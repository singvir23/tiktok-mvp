import { useEffect, useRef, useState } from 'react';
import { useAnalyticsStore } from '@/store/analyticsStore';

/**
 * Hook to track video visibility and dwell time using IntersectionObserver
 */
export const useVideoTracking = (videoId: string) => {
  const [isVisible, setIsVisible] = useState(false);
  const startTimeRef = useRef<number>(0);
  const videoRef = useRef<HTMLDivElement>(null);

  const trackDwellTime = useAnalyticsStore((state) => state.trackDwellTime);
  const setCurrentVideo = useAnalyticsStore((state) => state.setCurrentVideo);

  useEffect(() => {
    const currentRef = videoRef.current;
    if (!currentRef) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Video became visible
          startTimeRef.current = Date.now();
          setIsVisible(true);
          setCurrentVideo(videoId);
        } else {
          // Video left viewport
          if (startTimeRef.current > 0) {
            const endTime = Date.now();
            const dwellTime = endTime - startTimeRef.current;

            // Only track if user watched for at least 100ms
            if (dwellTime >= 100) {
              trackDwellTime(videoId, dwellTime);
            }

            startTimeRef.current = 0;
          }
          setIsVisible(false);
        }
      },
      {
        threshold: 0.5, // Video is considered visible when 50% is in viewport
        rootMargin: '0px',
      }
    );

    observer.observe(currentRef);

    return () => {
      // Track final dwell time on unmount
      if (startTimeRef.current > 0) {
        const endTime = Date.now();
        const dwellTime = endTime - startTimeRef.current;
        if (dwellTime >= 100) {
          trackDwellTime(videoId, dwellTime);
        }
      }

      observer.disconnect();
    };
  }, [videoId, trackDwellTime, setCurrentVideo]);

  return {
    videoRef,
    isVisible,
  };
};
