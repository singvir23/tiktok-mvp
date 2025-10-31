'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { ArrowLeftIcon, TrashIcon } from '@heroicons/react/24/outline';
import { useAnalyticsStore } from '@/store/analyticsStore';
import {
  calculateDashboardStats,
  formatDwellTime,
  formatNumber,
} from '@/utils/tracking';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

export default function Dashboard() {
  const router = useRouter();
  const analytics = useAnalyticsStore((state) => state.analytics);
  const maxScrollDepth = useAnalyticsStore((state) => state.maxScrollDepth);
  const clearAnalytics = useAnalyticsStore((state) => state.clearAnalytics);
  const loadFromLocalStorage = useAnalyticsStore(
    (state) => state.loadFromLocalStorage
  );

  const [stats, setStats] = useState(calculateDashboardStats([]));

  useEffect(() => {
    // Load analytics from localStorage initially
    loadFromLocalStorage();

    // Poll for updates every 500ms for real-time updates
    const interval = setInterval(() => {
      loadFromLocalStorage();
    }, 500);

    return () => clearInterval(interval);
  }, [loadFromLocalStorage]);

  useEffect(() => {
    // Recalculate stats when analytics change
    setStats(calculateDashboardStats(analytics));
  }, [analytics]);

  const handleReset = () => {
    if (confirm('Are you sure you want to clear all analytics data?')) {
      clearAnalytics();
      // Force reload to update UI
      setStats(calculateDashboardStats([]));
    }
  };

  const handleBackToFeed = () => {
    router.push('/');
  };

  // Chart data - Create a map to track unique video IDs in order
  const videoIdMap = new Map<string, number>();
  analytics.forEach((a) => {
    if (!videoIdMap.has(a.videoId)) {
      videoIdMap.set(a.videoId, videoIdMap.size + 1);
    }
  });

  const dwellTimeChartData = {
    labels: analytics.map((a) => `Video ${videoIdMap.get(a.videoId)}`),
    datasets: [
      {
        label: 'Dwell Time (seconds)',
        data: analytics.map((a) => a.dwellTime / 1000),
        backgroundColor: 'rgba(254, 44, 85, 0.6)',
        borderColor: 'rgba(254, 44, 85, 1)',
        borderWidth: 1,
      },
    ],
  };

  const engagementChartData = {
    labels: ['Likes', 'Comments', 'Shares'],
    datasets: [
      {
        data: [stats.totalLikes, stats.totalComments, stats.totalShares],
        backgroundColor: [
          'rgba(254, 44, 85, 0.8)',
          'rgba(0, 242, 234, 0.8)',
          'rgba(255, 206, 0, 0.8)',
        ],
        borderColor: [
          'rgba(254, 44, 85, 1)',
          'rgba(0, 242, 234, 1)',
          'rgba(255, 206, 0, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold text-gray-900">
              Analytics Dashboard
            </h1>
            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <TrashIcon className="h-5 w-5" />
                Reset Data
              </button>
              <button
                onClick={handleBackToFeed}
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
              >
                <ArrowLeftIcon className="h-5 w-5" />
                Back to Feed
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Summary cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">Videos Watched</p>
            <p className="text-3xl font-bold text-gray-900">
              {stats.totalVideosWatched}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">Avg Dwell Time</p>
            <p className="text-3xl font-bold text-gray-900">
              {formatDwellTime(stats.averageDwellTime)}
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">Max Scroll Depth</p>
            <p className="text-3xl font-bold text-gray-900">
              {((maxScrollDepth / (typeof window !== 'undefined' ? window.innerHeight : 1000)) + 1).toFixed(1)} screens
            </p>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <p className="text-sm text-gray-600 mb-1">Total Engagements</p>
            <p className="text-3xl font-bold text-gray-900">
              {stats.totalEngagements}
            </p>
          </div>
        </div>

        {/* Charts */}
        {analytics.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Dwell time chart */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Dwell Time Distribution
              </h2>
              <Bar
                data={dwellTimeChartData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      display: false,
                    },
                  },
                  scales: {
                    y: {
                      beginAtZero: true,
                    },
                  },
                }}
              />
            </div>

            {/* Engagement breakdown */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Engagement Breakdown
              </h2>
              <Doughnut
                data={engagementChartData}
                options={{
                  responsive: true,
                  plugins: {
                    legend: {
                      position: 'bottom',
                    },
                  },
                }}
              />
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-500 text-lg">
              No analytics data yet. Start watching videos to see metrics here!
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
