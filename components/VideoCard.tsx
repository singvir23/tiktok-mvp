'use client';

import React, { useRef, useEffect, useState } from 'react';
import { Video } from '@/types';
import { useVideoTracking } from '@/hooks/useVideoTracking';
import { VideoInfo } from './VideoInfo';
import { EngagementButtons } from './EngagementButtons';
import { CommentsModal } from './CommentsModal';

interface VideoCardProps {
  video: Video;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video }) => {
  const { videoRef, isVisible } = useVideoTracking(video.id);
  const videoElementRef = useRef<HTMLVideoElement>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [isCommentsOpen, setIsCommentsOpen] = useState(false);

  // Auto-play/pause based on visibility
  useEffect(() => {
    const videoElement = videoElementRef.current;
    if (!videoElement) return;

    if (isVisible && !isPaused) {
      videoElement.play().catch((error) => {
        console.error('Error playing video:', error);
      });
    } else {
      videoElement.pause();
    }
  }, [isVisible, isPaused]);

  const handleVideoClick = () => {
    const videoElement = videoElementRef.current;
    if (!videoElement) return;

    if (videoElement.paused) {
      videoElement.play();
      setIsPaused(false);
    } else {
      videoElement.pause();
      setIsPaused(true);
    }
  };

  return (
    <div
      ref={videoRef}
      className="relative h-screen w-full snap-start snap-always bg-black overflow-hidden flex items-center justify-center"
    >
      {/* Video element - Vertical aspect ratio (9:16) */}
      <video
        ref={videoElementRef}
        src={video.url}
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center' }}
        loop
        muted
        playsInline
        onClick={handleVideoClick}
      />

      {/* Overlay gradient for better text visibility */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50 pointer-events-none" />

      {/* Video information */}
      <VideoInfo
        username={video.username}
        caption={video.caption}
        sound={video.sound}
      />

      {/* Engagement buttons */}
      <EngagementButtons
        videoId={video.id}
        initialLikes={video.initialLikes}
        initialComments={video.initialComments}
        initialShares={video.initialShares}
        onCommentClick={() => setIsCommentsOpen(true)}
      />

      {/* Play/Pause indicator */}
      {isPaused && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="bg-black/50 rounded-full p-6">
            <svg
              className="w-16 h-16 text-white"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      )}

      {/* Comments Modal */}
      <CommentsModal
        isOpen={isCommentsOpen}
        onClose={() => setIsCommentsOpen(false)}
        comments={video.comments}
        commentCount={video.initialComments}
        videoId={video.id}
      />
    </div>
  );
};
