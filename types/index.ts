// Comment interface
export interface Comment {
  id: string;
  username: string;
  text: string;
  timestamp: number;
  likes: number;
}

// Video metadata interface
export interface Video {
  id: string;
  url: string;
  username: string;
  caption: string;
  sound: string;
  initialLikes: number;
  initialComments: number;
  initialShares: number;
  comments: Comment[];
}

// Engagement type enum
export enum EngagementType {
  LIKE = 'like',
  COMMENT = 'comment',
  SHARE = 'share',
}

// Analytics event for a single video
export interface VideoAnalytics {
  videoId: string;
  dwellTime: number;          // milliseconds
  scrollDepth: number;         // pixels
  scrollVelocity: number;      // px/second
  likes: number;
  comments: number;
  shares: number;
  timestamp: number;
  viewCount: number;
}

// Aggregated dashboard statistics
export interface DashboardStats {
  totalVideosWatched: number;
  averageDwellTime: number;
  totalScrollDepth: number;
  averageScrollVelocity: number;
  totalEngagements: number;
  totalLikes: number;
  totalComments: number;
  totalShares: number;
}

// Per-video summary for dashboard table
export interface VideoSummary {
  videoId: string;
  dwellTime: number;
  engagements: number;
  viewCount: number;
}

// Scroll metrics
export interface ScrollMetrics {
  scrollDepth: number;
  scrollVelocity: number;
  lastScrollY: number;
  lastTimestamp: number;
}

// Store state interface
export interface AnalyticsState {
  analytics: VideoAnalytics[];
  currentVideoId: string | null;
  scrollMetrics: ScrollMetrics;
  maxScrollDepth: number;

  // Actions
  trackDwellTime: (videoId: string, dwellTime: number) => void;
  trackEngagement: (videoId: string, type: EngagementType) => void;
  trackScroll: (scrollDepth: number, scrollVelocity: number) => void;
  setCurrentVideo: (videoId: string) => void;
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => void;
  clearAnalytics: () => void;
}
