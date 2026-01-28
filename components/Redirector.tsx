import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Loader2, AlertCircle } from 'lucide-react';

export const Redirector: React.FC = () => {
    const { slug } = useParams<{ slug: string }>();
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    useEffect(() => {
        const handleRedirect = async () => {
            if (!slug) return;

            try {
                const longUrl = await api.getLongUrl(slug);
                if (longUrl) {
                    // Record the click first
                    await api.recordClick(slug);
                    // Then redirect
                    window.location.href = longUrl;
                } else {
                    setError('Link not found or has expired.');
                }
            } catch (err) {
                setError('An error occurred while redirecting.');
            }
        };

        handleRedirect();
    }, [slug]);

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center p-4">
                <div className="bg-white p-8 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 max-w-sm w-full text-center space-y-4">
                    <div className="mx-auto w-12 h-12 bg-red-50 text-red-600 rounded-full flex items-center justify-center">
                        <AlertCircle className="h-6 w-6" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">Oops!</h2>
                    <p className="text-gray-500 text-sm">{error}</p>
                    <button
                        onClick={() => navigate('/login')}
                        className="w-full py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 transition-colors"
                    >
                        Go to Homepage
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center">
            <div className="flex flex-col items-center space-y-4">
                <Loader2 className="h-10 w-10 text-indigo-600 animate-spin" />
                <div className="text-center">
                    <h2 className="text-xl font-bold text-gray-900">Redirecting you...</h2>
                    <p className="text-gray-500 text-sm">One moment while we find your destination.</p>
                </div>
            </div>
        </div>
    );
};
