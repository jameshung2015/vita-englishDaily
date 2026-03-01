import React from 'react';

interface VideoPlayerProps {
  youtubeId: string;
}

/**
 * VideoPlayer Component
 * - YouTube视频嵌入
 * - 响应式设计
 * - 无状态组件
 */
export default function VideoPlayer({ youtubeId }: VideoPlayerProps) {
  return (
    <div className="w-full aspect-video rounded-lg overflow-hidden shadow-md">
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title="YouTube video player"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
}
