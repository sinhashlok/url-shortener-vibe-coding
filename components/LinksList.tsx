import React from 'react';
import { Search, BarChart2, Clock, MousePointer2, ExternalLink, ArrowRight, RefreshCw } from 'lucide-react';
import { LinkData } from '../types';
import { Input } from './ui/Input';
import { Button } from './ui/Button';

interface LinksListProps {
  links: LinkData[];
  onSelectLink: (link: LinkData) => void;
  onRefresh?: () => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isLoading: boolean;
}

export const LinksList: React.FC<LinksListProps> = ({
  links,
  onSelectLink,
  onRefresh,
  searchQuery,
  setSearchQuery,
  isLoading
}) => {
  const filteredLinks = links.filter(
    (link) =>
      link.longUrl.toLowerCase().includes(searchQuery.toLowerCase()) ||
      link.shortUrl.toLowerCase().includes(searchQuery.toLowerCase()) ||
      link.slug.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-bold text-gray-900">Recent Links</h2>
          {onRefresh && (
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all"
              title="Refresh links"
            >
              <RefreshCw className={`h-4 w-4 ${isLoading ? 'animate-spin text-indigo-500' : ''}`} />
            </button>
          )}
        </div>
        <div className="w-full sm:w-72">
          <Input
            placeholder="Search links..."
            leftIcon={<Search className="h-4 w-4 text-gray-400" />}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {[1, 2, 3].map(i => (
            <div key={i} className="bg-white rounded-xl h-24 shadow-sm animate-pulse" />
          ))}
        </div>
      ) : filteredLinks.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <div className="mx-auto h-12 w-12 text-gray-300 mb-4">
            <Search className="h-full w-full" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No links found</h3>
          <p className="text-gray-500">
            {searchQuery ? `No results for "${searchQuery}"` : "You haven't created any links yet."}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredLinks.map((link) => (
            <div
              key={link.id}
              className="group bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-5 transition-all hover:shadow-md hover:border-indigo-100"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <a
                      href={`/s/${link.slug}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-indigo-600 font-bold text-lg hover:underline truncate"
                    >
                      {link.shortUrl}
                    </a>
                    <span className="inline-flex items-center rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-800">
                      {link.slug}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-gray-500 text-sm">
                    <ArrowRight className="h-3 w-3" />
                    <p className="truncate max-w-md" title={link.longUrl}>{link.longUrl}</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 sm:gap-6 border-t sm:border-t-0 border-gray-100 pt-4 sm:pt-0">
                  <div className="flex items-center gap-8 text-sm">
                    <div className="flex flex-col items-start sm:items-end">
                      <span className="flex items-center gap-1 text-gray-400 text-xs uppercase font-semibold">
                        <MousePointer2 className="h-3 w-3" /> Clicks
                      </span>
                      <span className="font-bold text-gray-900">{link.totalClicks}</span>
                    </div>
                    <div className="flex flex-col items-start sm:items-end w-24">
                      <span className="flex items-center gap-1 text-gray-400 text-xs uppercase font-semibold">
                        <Clock className="h-3 w-3" /> Last Clicked
                      </span>
                      <span className="text-gray-900">
                        {link.lastClickedAt
                          ? new Date(link.lastClickedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })
                          : '-'}
                      </span>
                    </div>
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => onSelectLink(link)}
                    className="bg-indigo-50 text-indigo-700 hover:bg-indigo-100 shadow-none border-none ring-0 shrink-0"
                  >
                    <BarChart2 className="h-4 w-4 sm:mr-2" />
                    <span className="hidden sm:inline">Analytics</span>
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
