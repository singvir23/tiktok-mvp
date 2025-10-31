import React from 'react';
import { MusicalNoteIcon } from '@heroicons/react/24/solid';

interface VideoInfoProps {
  username: string;
  caption: string;
  sound: string;
}

export const VideoInfo: React.FC<VideoInfoProps> = ({
  username,
  caption,
  sound,
}) => {
  return (
    <div className="absolute bottom-4 left-4 right-20 text-white z-10">
      {/* Username */}
      <div className="flex items-center gap-2 mb-2">
        <span className="font-semibold text-lg">@{username}</span>
      </div>

      {/* Caption */}
      <p className="text-sm mb-3 line-clamp-2">{caption}</p>

      {/* Sound info with scrolling animation */}
      <div className="flex items-center gap-2 text-sm">
        <MusicalNoteIcon className="h-4 w-4" />
        <div className="overflow-hidden flex-1">
          <div className="animate-scroll whitespace-nowrap">
            <span>{sound}</span>
            <span className="ml-8">{sound}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
