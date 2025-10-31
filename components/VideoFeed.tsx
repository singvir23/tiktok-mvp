'use client';

import React, { useEffect, useRef } from 'react';
import { ChartBarIcon } from '@heroicons/react/24/outline';
import { Video } from '@/types';
import { VideoCard } from './VideoCard';
import { useAnalyticsStore } from '@/store/analyticsStore';
import { calculateScrollVelocity } from '@/utils/tracking';

interface VideoFeedProps {
  videos: Video[];
}

export const VideoFeed: React.FC<VideoFeedProps> = ({ videos }) => {
  const loadFromLocalStorage = useAnalyticsStore(
    (state) => state.loadFromLocalStorage
  );
  const trackScroll = useAnalyticsStore((state) => state.trackScroll);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const lastScrollY = useRef(0);
  const lastTimestamp = useRef(Date.now());

  // Load analytics from localStorage on mount
  useEffect(() => {
    loadFromLocalStorage();
  }, [loadFromLocalStorage]);

  // Track scroll metrics on the container
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    let timeoutId: NodeJS.Timeout;

    const handleScroll = () => {
      const currentY = container.scrollTop;
      const currentTime = Date.now();

      // Calculate distance and time difference
      const distance = Math.abs(currentY - lastScrollY.current);
      const timeDiff = currentTime - lastTimestamp.current;

      // Calculate velocity
      const velocity = calculateScrollVelocity(distance, timeDiff);

      // Scroll depth is the current vertical position from the top
      const scrollDepth = currentY;

      // Debounce the tracking update
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        trackScroll(scrollDepth, velocity);
      }, 100);

      // Update refs
      lastScrollY.current = currentY;
      lastTimestamp.current = currentTime;
    };

    container.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      container.removeEventListener('scroll', handleScroll);
      clearTimeout(timeoutId);
    };
  }, [trackScroll]);

  const goToDashboard = () => {
    // Open dashboard in a new tab for real-time monitoring
    window.open('/dashboard', '_blank');
  };

  return (
    <div className="relative h-screen overflow-hidden">
      {/* Snap scroll container */}
      <div
        ref={scrollContainerRef}
        className="h-screen overflow-y-scroll snap-y snap-mandatory scrollbar-hide"
      >
        {videos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>

      {/* Dashboard FAB button */}
      <button
        onClick={goToDashboard}
        className="fixed bottom-6 right-6 bg-tiktok-pink text-white p-4 rounded-full shadow-lg z-50 hover:bg-tiktok-pink/90 transition-all active:scale-95"
        aria-label="Go to Dashboard"
      >
        <ChartBarIcon className="h-6 w-6" />
      </button>
    </div>
  );
};
