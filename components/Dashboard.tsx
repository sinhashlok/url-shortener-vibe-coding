import React, { useState, useEffect } from 'react';
import { Header } from './Header';
import { ShortenerForm } from './ShortenerForm';
import { LinksList } from './LinksList';
import { AnalyticsModal } from './AnalyticsModal';
import { api } from '../services/api';
import { LinkData } from '../types';
import { XCircle, CheckCircle2 } from 'lucide-react';
import { ErrorBoundary } from './ui/ErrorBoundary';

export const Dashboard: React.FC = () => {
    const [links, setLinks] = useState<LinkData[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedLink, setSelectedLink] = useState<LinkData | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [toast, setToast] = useState<{ type: 'success' | 'error', message: string } | null>(null);

    useEffect(() => {
        loadLinks();
    }, []);

    const loadLinks = async () => {
        setLoading(true);
        try {
            const data = await api.getLinks();
            setLinks(data);
        } catch (error) {
            showToast('error', 'Failed to load links');
        } finally {
            setLoading(false);
        }
    };

    const handleLinkCreated = (newLink: LinkData) => {
        setLinks(prev => [newLink, ...prev]);
        showToast('success', 'Link shortened successfully!');
    };

    const handleError = (msg: string) => {
        showToast('error', msg);
    };

    const showToast = (type: 'success' | 'error', message: string) => {
        setToast({ type, message });
        setTimeout(() => setToast(null), 3000);
    };

    const openAnalytics = (link: LinkData) => {
        setSelectedLink(link);
        setIsModalOpen(true);
    };

    const closeAnalytics = () => {
        setIsModalOpen(false);
        setTimeout(() => setSelectedLink(null), 300); // Clear after animation
    };

    return (
        <ErrorBoundary>
            <div className="min-h-screen bg-gray-50 flex flex-col">
                <Header />

                <main className="flex-grow max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
                    {/* Intro */}
                    <div className="text-center space-y-2 mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 tracking-tight sm:text-4xl">
                            Shorten links. <span className="text-indigo-600">Track clicks.</span>
                        </h1>
                        <p className="text-lg text-gray-500 max-w-2xl mx-auto">
                            Optimize your social media marketing and get insights into your audience with our powerful link management tool.
                        </p>
                    </div>

                    <ShortenerForm
                        onLinkCreated={handleLinkCreated}
                        onError={handleError}
                    />

                    <LinksList
                        links={links}
                        isLoading={loading}
                        onSelectLink={openAnalytics}
                        onRefresh={loadLinks}
                        searchQuery={searchQuery}
                        setSearchQuery={setSearchQuery}
                    />
                </main>

                <AnalyticsModal
                    link={selectedLink}
                    isOpen={isModalOpen}
                    onClose={closeAnalytics}
                />

                {/* Toast Notification */}
                {toast && (
                    <div className={`fixed bottom-4 right-4 z-50 rounded-lg shadow-lg p-4 flex items-center gap-3 transition-all transform animate-slide-in
                ${toast.type === 'success' ? 'bg-green-600 text-white' : 'bg-red-600 text-white'}`}
                    >
                        {toast.type === 'success' ? <CheckCircle2 className="h-5 w-5" /> : <XCircle className="h-5 w-5" />}
                        <span className="font-medium">{toast.message}</span>
                    </div>
                )}

                {/* Footer */}
                <footer className="bg-white border-t border-gray-200 mt-auto">
                    <div className="max-w-4xl mx-auto px-4 py-6 text-center text-sm text-gray-500">
                        &copy; {new Date().getFullYear()} ShortTrack. All rights reserved.
                    </div>
                </footer>
            </div>
        </ErrorBoundary>
    );
};
