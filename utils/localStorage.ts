import { VideoAnalytics } from '@/types';

const ANALYTICS_KEY = 'tiktok-analytics';
const MAX_SCROLL_DEPTH_KEY = 'tiktok-max-scroll-depth';

/**
 * Get analytics data from localStorage
 */
export const getAnalytics = (): VideoAnalytics[] => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const data = localStorage.getItem(ANALYTICS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
};

/**
 * Save analytics data to localStorage
 */
export const saveAnalytics = (analytics: VideoAnalytics[]): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.setItem(ANALYTICS_KEY, JSON.stringify(analytics));
  } catch (error) {
    console.error('Error writing to localStorage:', error);
  }
};

/**
 * Clear all analytics data from localStorage
 */
export const clearAnalytics = (): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.removeItem(ANALYTICS_KEY);
    localStorage.removeItem(MAX_SCROLL_DEPTH_KEY);
  } catch (error) {
    console.error('Error clearing localStorage:', error);
  }
};

/**
 * Get max scroll depth from localStorage
 */
export const getMaxScrollDepth = (): number => {
  if (typeof window === 'undefined') {
    return 0;
  }

  try {
    const data = localStorage.getItem(MAX_SCROLL_DEPTH_KEY);
    return data ? parseFloat(data) : 0;
  } catch (error) {
    console.error('Error reading max scroll depth from localStorage:', error);
    return 0;
  }
};

/**
 * Save max scroll depth to localStorage
 */
export const saveMaxScrollDepth = (depth: number): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.setItem(MAX_SCROLL_DEPTH_KEY, depth.toString());
  } catch (error) {
    console.error('Error writing max scroll depth to localStorage:', error);
  }
};

/**
 * Get a single video's analytics by ID
 */
export const getVideoAnalytics = (videoId: string): VideoAnalytics | null => {
  const analytics = getAnalytics();
  return analytics.find((a) => a.videoId === videoId) || null;
};

/**
 * Update or create analytics for a specific video
 */
export const updateVideoAnalytics = (
  videoId: string,
  updates: Partial<VideoAnalytics>
): void => {
  const analytics = getAnalytics();
  const existingIndex = analytics.findIndex((a) => a.videoId === videoId);

  if (existingIndex >= 0) {
    // Update existing
    analytics[existingIndex] = {
      ...analytics[existingIndex],
      ...updates,
    };
  } else {
    // Create new
    analytics.push({
      videoId,
      dwellTime: 0,
      scrollDepth: 0,
      scrollVelocity: 0,
      likes: 0,
      comments: 0,
      shares: 0,
      viewCount: 0,
      timestamp: Date.now(),
      ...updates,
    });
  }

  saveAnalytics(analytics);
};
