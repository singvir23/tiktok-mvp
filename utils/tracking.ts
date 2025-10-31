import { VideoAnalytics, DashboardStats, VideoSummary } from '@/types';

/**
 * Calculate scroll velocity in pixels per second
 */
export const calculateScrollVelocity = (
  distance: number,
  timeDiff: number
): number => {
  if (timeDiff === 0) return 0;
  return Math.abs(distance / (timeDiff / 1000)); // Convert ms to seconds
};

/**
 * Calculate average dwell time per video watched from analytics array
 */
export const calculateAverageDwellTime = (
  analytics: VideoAnalytics[]
): number => {
  if (analytics.length === 0) return 0;
  const totalDwellTime = analytics.reduce((sum, a) => sum + a.dwellTime, 0);
  const videosWatched = analytics.filter((a) => a.viewCount > 0).length;
  return videosWatched > 0 ? totalDwellTime / videosWatched : 0;
};

/**
 * Calculate total engagements across all videos
 */
export const aggregateEngagements = (analytics: VideoAnalytics[]): {
  totalLikes: number;
  totalComments: number;
  totalShares: number;
  totalEngagements: number;
} => {
  return analytics.reduce(
    (acc, a) => ({
      totalLikes: acc.totalLikes + a.likes,
      totalComments: acc.totalComments + a.comments,
      totalShares: acc.totalShares + a.shares,
      totalEngagements:
        acc.totalEngagements + a.likes + a.comments + a.shares,
    }),
    { totalLikes: 0, totalComments: 0, totalShares: 0, totalEngagements: 0 }
  );
};

/**
 * Group analytics by video ID
 */
export const groupByVideo = (
  analytics: VideoAnalytics[]
): Map<string, VideoAnalytics> => {
  const grouped = new Map<string, VideoAnalytics>();
  analytics.forEach((a) => {
    grouped.set(a.videoId, a);
  });
  return grouped;
};

/**
 * Calculate dashboard statistics from analytics data
 */
export const calculateDashboardStats = (
  analytics: VideoAnalytics[]
): DashboardStats => {
  if (analytics.length === 0) {
    return {
      totalVideosWatched: 0,
      averageDwellTime: 0,
      totalScrollDepth: 0,
      averageScrollVelocity: 0,
      totalEngagements: 0,
      totalLikes: 0,
      totalComments: 0,
      totalShares: 0,
    };
  }

  const engagements = aggregateEngagements(analytics);
  const avgDwellTime = calculateAverageDwellTime(analytics);

  // Get the maximum scroll depth reached (how far down from first video)
  const maxScrollDepth = analytics.reduce(
    (max, a) => Math.max(max, a.scrollDepth),
    0
  );

  const avgScrollVelocity =
    analytics.reduce((sum, a) => sum + a.scrollVelocity, 0) /
    analytics.length;

  return {
    totalVideosWatched: analytics.filter((a) => a.viewCount > 0).length,
    averageDwellTime: avgDwellTime,
    totalScrollDepth: maxScrollDepth,
    averageScrollVelocity: avgScrollVelocity,
    totalEngagements: engagements.totalEngagements,
    totalLikes: engagements.totalLikes,
    totalComments: engagements.totalComments,
    totalShares: engagements.totalShares,
  };
};

/**
 * Get per-video summaries for dashboard table
 */
export const getVideoSummaries = (
  analytics: VideoAnalytics[]
): VideoSummary[] => {
  return analytics.map((a) => ({
    videoId: a.videoId,
    dwellTime: a.dwellTime,
    engagements: a.likes + a.comments + a.shares,
    viewCount: a.viewCount,
  }));
};

/**
 * Format milliseconds to readable time string
 */
export const formatDwellTime = (ms: number): string => {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = seconds % 60;

  if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  }
  return `${seconds}s`;
};

/**
 * Format large numbers with K, M suffixes
 */
export const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  }
  if (num >= 1000) {
    return `${(num / 1000).toFixed(1)}K`;
  }
  return num.toString();
};

/**
 * Format scroll depth to readable string
 */
export const formatScrollDepth = (pixels: number): string => {
  const screenHeights = pixels / window.innerHeight;
  return `${screenHeights.toFixed(1)} screens`;
};
