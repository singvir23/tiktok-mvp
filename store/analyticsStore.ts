import { create } from 'zustand';
import { AnalyticsState, VideoAnalytics, EngagementType } from '@/types';
import {
  getAnalytics,
  saveAnalytics,
  clearAnalytics as clearLocalStorage,
  getMaxScrollDepth,
  saveMaxScrollDepth,
} from '@/utils/localStorage';

export const useAnalyticsStore = create<AnalyticsState>((set, get) => ({
  analytics: [],
  currentVideoId: null,
  maxScrollDepth: 0,
  scrollMetrics: {
    scrollDepth: 0,
    scrollVelocity: 0,
    lastScrollY: 0,
    lastTimestamp: Date.now(),
  },

  /**
   * Track dwell time for a video
   */
  trackDwellTime: (videoId: string, dwellTime: number) => {
    const state = get();
    const existingAnalytics = state.analytics.find((a) => a.videoId === videoId);

    if (existingAnalytics) {
      // Update existing analytics with current scroll metrics
      const updatedAnalytics = state.analytics.map((a) =>
        a.videoId === videoId
          ? {
              ...a,
              dwellTime: a.dwellTime + dwellTime,
              viewCount: a.viewCount + 1,
              scrollDepth: state.scrollMetrics.scrollDepth,
              scrollVelocity: state.scrollMetrics.scrollVelocity,
              timestamp: Date.now(),
            }
          : a
      );
      set({ analytics: updatedAnalytics });
    } else {
      // Create new analytics entry
      const newAnalytics: VideoAnalytics = {
        videoId,
        dwellTime,
        scrollDepth: state.scrollMetrics.scrollDepth,
        scrollVelocity: state.scrollMetrics.scrollVelocity,
        likes: 0,
        comments: 0,
        shares: 0,
        viewCount: 1,
        timestamp: Date.now(),
      };
      set({ analytics: [...state.analytics, newAnalytics] });
    }
  },

  /**
   * Track engagement (like, comment, share)
   */
  trackEngagement: (videoId: string, type: EngagementType) => {
    const state = get();
    const existingAnalytics = state.analytics.find((a) => a.videoId === videoId);

    if (existingAnalytics) {
      // Update existing analytics
      const updatedAnalytics = state.analytics.map((a) =>
        a.videoId === videoId
          ? {
              ...a,
              likes: type === EngagementType.LIKE ? a.likes + 1 : a.likes,
              comments: type === EngagementType.COMMENT ? a.comments + 1 : a.comments,
              shares: type === EngagementType.SHARE ? a.shares + 1 : a.shares,
              timestamp: Date.now(),
            }
          : a
      );
      set({ analytics: updatedAnalytics });
    } else {
      // Create new analytics entry with engagement
      const newAnalytics: VideoAnalytics = {
        videoId,
        dwellTime: 0,
        scrollDepth: state.scrollMetrics.scrollDepth,
        scrollVelocity: state.scrollMetrics.scrollVelocity,
        likes: type === EngagementType.LIKE ? 1 : 0,
        comments: type === EngagementType.COMMENT ? 1 : 0,
        shares: type === EngagementType.SHARE ? 1 : 0,
        viewCount: 0,
        timestamp: Date.now(),
      };
      set({ analytics: [...state.analytics, newAnalytics] });
    }
  },

  /**
   * Track scroll metrics
   */
  trackScroll: (scrollDepth: number, scrollVelocity: number) => {
    const state = get();
    const newMaxDepth = Math.max(state.maxScrollDepth, scrollDepth);
    set({
      maxScrollDepth: newMaxDepth,
      scrollMetrics: {
        scrollDepth,
        scrollVelocity,
        lastScrollY: window.scrollY,
        lastTimestamp: Date.now(),
      },
    });
    saveMaxScrollDepth(newMaxDepth);
  },

  /**
   * Set the currently visible video
   */
  setCurrentVideo: (videoId: string) => {
    set({ currentVideoId: videoId });
  },

  /**
   * Save analytics to localStorage
   */
  saveToLocalStorage: () => {
    const state = get();
    saveAnalytics(state.analytics);
    saveMaxScrollDepth(state.maxScrollDepth);
  },

  /**
   * Load analytics from localStorage
   */
  loadFromLocalStorage: () => {
    const analytics = getAnalytics();
    const maxScrollDepth = getMaxScrollDepth();
    set({ analytics, maxScrollDepth });
  },

  /**
   * Clear all analytics
   */
  clearAnalytics: () => {
    set({
      analytics: [],
      currentVideoId: null,
      maxScrollDepth: 0,
      scrollMetrics: {
        scrollDepth: 0,
        scrollVelocity: 0,
        lastScrollY: 0,
        lastTimestamp: Date.now(),
      },
    });
    clearLocalStorage();
  },
}));

// Auto-save to localStorage every 3 seconds
if (typeof window !== 'undefined') {
  setInterval(() => {
    const store = useAnalyticsStore.getState();
    store.saveToLocalStorage();
  }, 3000);
}
