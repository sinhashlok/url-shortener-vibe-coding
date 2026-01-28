import React, { useState } from 'react';
import { Link as LinkIcon, Wand2, Copy, Check } from 'lucide-react';
import { Button } from './ui/Button';
import { Input } from './ui/Input';
import { LinkData } from '../types';
import { api } from '../services/api';

interface ShortenerFormProps {
  onLinkCreated: (link: LinkData) => void;
  onError: (msg: string) => void;
}

export const ShortenerForm: React.FC<ShortenerFormProps> = ({ onLinkCreated, onError }) => {
  const [longUrl, setLongUrl] = useState('');
  const [slug, setSlug] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [lastCreated, setLastCreated] = useState<LinkData | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!longUrl) return;

    setIsLoading(true);
    setLastCreated(null);

    try {
      const newLink = await api.createLink(longUrl, slug);
      setLongUrl('');
      setSlug('');
      setLastCreated(newLink);
      onLinkCreated(newLink);
    } catch (err) {
      if (err instanceof Error) {
        onError(err.message);
      } else {
        onError('An unexpected error occurred.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = () => {
    if (lastCreated) {
      navigator.clipboard.writeText(lastCreated.shortUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-7 lg:col-span-8">
            <Input
              placeholder="Paste your long link here (e.g., https://super-long-site.com/...)"
              value={longUrl}
              onChange={(e) => setLongUrl(e.target.value)}
              leftIcon={<LinkIcon className="h-4 w-4 text-gray-400" />}
              required
              type="url"
            />
          </div>
          <div className="md:col-span-3 lg:col-span-2">
            <Input
              placeholder="alias (optional)"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              leftIcon={<span className="text-gray-400 text-xs font-mono">/</span>}
            />
          </div>
          <div className="md:col-span-2 lg:col-span-2">
            <Button
              type="submit"
              className="w-full"
              isLoading={isLoading}
              disabled={!longUrl}
            >
              Shorten
            </Button>
          </div>
        </div>
      </form>

      {lastCreated && (
        <div className="mt-6 p-4 bg-green-50 rounded-lg border border-green-100 animate-fade-in-up flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 overflow-hidden w-full">
            <div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center shrink-0">
              <Wand2 className="h-5 w-5 text-green-600" />
            </div>
            <div className="min-w-0">
              <p className="text-sm text-green-800 font-medium">Link created successfully!</p>
              <p className="text-green-700 font-bold truncate text-lg">{lastCreated.shortUrl}</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className={`shrink-0 border-green-200 hover:bg-green-100 text-green-700 ${copied ? 'bg-green-100' : 'bg-white'}`}
            onClick={handleCopy}
          >
            {copied ? <Check className="h-4 w-4 mr-2" /> : <Copy className="h-4 w-4 mr-2" />}
            {copied ? 'Copied!' : 'Copy Link'}
          </Button>
        </div>
      )}
    </div>
  );
};
