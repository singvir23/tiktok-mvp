import React, { useState } from 'react';
import {
  HeartIcon,
  ChatBubbleOvalLeftIcon,
  ShareIcon,
} from '@heroicons/react/24/outline';
import { HeartIcon as HeartIconSolid } from '@heroicons/react/24/solid';
import { useAnalyticsStore } from '@/store/analyticsStore';
import { EngagementType } from '@/types';
import { formatNumber } from '@/utils/tracking';

interface EngagementButtonsProps {
  videoId: string;
  initialLikes: number;
  initialComments: number;
  initialShares: number;
  onCommentClick: () => void;
}

export const EngagementButtons: React.FC<EngagementButtonsProps> = ({
  videoId,
  initialLikes,
  initialComments,
  initialShares,
  onCommentClick,
}) => {
  const [likes, setLikes] = useState(initialLikes);
  const [comments, setComments] = useState(initialComments);
  const [shares, setShares] = useState(initialShares);
  const [isLiked, setIsLiked] = useState(false);

  const trackEngagement = useAnalyticsStore((state) => state.trackEngagement);

  const handleLike = () => {
    if (!isLiked) {
      setLikes((prev) => prev + 1);
      setIsLiked(true);
      trackEngagement(videoId, EngagementType.LIKE);
    } else {
      setLikes((prev) => prev - 1);
      setIsLiked(false);
    }
  };

  const handleComment = () => {
    onCommentClick();
  };

  const handleShare = () => {
    setShares((prev) => prev + 1);
    trackEngagement(videoId, EngagementType.SHARE);
  };

  return (
    <div className="absolute right-4 bottom-24 flex flex-col gap-6 z-10">
      {/* Like button */}
      <button
        onClick={handleLike}
        className="flex flex-col items-center gap-1 text-white transition-transform active:scale-125"
      >
        {isLiked ? (
          <HeartIconSolid className="h-8 w-8 text-tiktok-pink animate-bounce" />
        ) : (
          <HeartIcon className="h-8 w-8" />
        )}
        <span className="text-xs font-semibold">{formatNumber(likes)}</span>
      </button>

      {/* Comment button */}
      <button
        onClick={handleComment}
        className="flex flex-col items-center gap-1 text-white transition-transform active:scale-125"
      >
        <ChatBubbleOvalLeftIcon className="h-8 w-8" />
        <span className="text-xs font-semibold">{formatNumber(comments)}</span>
      </button>

      {/* Share button */}
      <button
        onClick={handleShare}
        className="flex flex-col items-center gap-1 text-white transition-transform active:scale-125"
      >
        <ShareIcon className="h-8 w-8" />
        <span className="text-xs font-semibold">{formatNumber(shares)}</span>
      </button>
    </div>
  );
};
