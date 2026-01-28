import React from 'react';
import { X, Calendar, MousePointer2, ExternalLink, BarChart2 } from 'lucide-react';
import { ErrorBoundary } from './ui/ErrorBoundary';
import { LinkData } from '../types';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid
} from 'recharts';

interface AnalyticsModalProps {
  link: LinkData | null;
  isOpen: boolean;
  onClose: () => void;
}

export const AnalyticsModal: React.FC<AnalyticsModalProps> = ({ link, isOpen, onClose }) => {
  if (!isOpen || !link) return null;

  // Format date for chart
  const dailyClicks = Array.isArray(link.dailyClicks) ? link.dailyClicks : [];
  const chartData = dailyClicks.map(item => {
    let dateLabel = 'Unknown';
    try {
      const d = new Date(item.date);
      if (!isNaN(d.getTime())) {
        dateLabel = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      }
    } catch (e) { }

    return {
      name: dateLabel,
      clicks: (item && typeof item.count === 'number') ? item.count : 0
    };
  }).reverse(); // Show oldest to newest

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-gray-900/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Content */}
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[85vh] overflow-hidden flex flex-col animate-scale-in">

        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-100">
          <div>
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              Analytics
              <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                Last 30 Days
              </span>
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="p-6 overflow-y-auto">
          {/* Link Details Card */}
          <div className="bg-indigo-50 rounded-xl p-4 mb-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="overflow-hidden">
                <div className="flex items-center gap-2 text-indigo-900 font-bold text-lg">
                  {link.shortUrl}
                  <a href={link.longUrl} target="_blank" rel="noopener noreferrer" className="text-indigo-400 hover:text-indigo-600">
                    <ExternalLink className="h-4 w-4" />
                  </a>
                </div>
                <p className="text-indigo-700/80 text-sm truncate max-w-md">{link.longUrl}</p>
              </div>
              <div className="flex gap-4 shrink-0">
                <div className="flex flex-col items-end">
                  <span className="text-xs uppercase tracking-wider text-indigo-600 font-semibold">Total Clicks</span>
                  <span className="text-2xl font-bold text-indigo-900">{link.totalClicks}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white border border-gray-200 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-gray-500 mb-1">
                <Calendar className="h-4 w-4" />
                <span className="text-xs font-medium uppercase">Created</span>
              </div>
              <p className="text-gray-900 font-semibold">
                {new Date(link.createdAt).toLocaleDateString(undefined, { dateStyle: 'medium' })}
              </p>
            </div>
            <div className="bg-white border border-gray-200 p-4 rounded-xl">
              <div className="flex items-center gap-2 text-gray-500 mb-1">
                <MousePointer2 className="h-4 w-4" />
                <span className="text-xs font-medium uppercase">Last Click</span>
              </div>
              <p className="text-gray-900 font-semibold">
                {link.lastClickedAt
                  ? new Date(link.lastClickedAt).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
                  : 'Never'}
              </p>
            </div>
          </div>

          {/* Chart */}
          <div className="h-96 w-full">
            <h3 className="text-sm font-semibold text-gray-900 mb-4">Click Trend</h3>
            <ErrorBoundary>
              <ResponsiveContainer width="100%" height="100%" debounce={50}>
                <BarChart data={chartData} margin={{ top: 5, right: 30, left: 0, bottom: 25 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                    dy={10}
                    minTickGap={30}
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 12, fill: '#6B7280' }}
                  />
                  <Tooltip
                    cursor={{ fill: '#F3F4F6' }}
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Bar
                    dataKey="clicks"
                    fill="#4F46E5"
                    radius={[4, 4, 0, 0]}
                    barSize={32}
                  />
                </BarChart>
              </ResponsiveContainer>
            </ErrorBoundary>
          </div>
        </div>
      </div>
    </div>
  );
};
