'use client';

import { useState } from 'react';

interface LiteVideoPlayerProps {
  src: string;
  poster: string;
  title: string;
  badge?: string;
  eagerPoster?: boolean;
}

export function LiteVideoPlayer({ src, poster, title, badge, eagerPoster = false }: LiteVideoPlayerProps) {
  const [playing, setPlaying] = useState(false);

  if (playing) {
    return (
      <video controls autoPlay muted loop playsInline poster={poster}>
        <source src={src} type="video/mp4" />
      </video>
    );
  }

  return (
    <button
      type="button"
      className="lite-video-facade"
      aria-label={`播放视频：${title}`}
      onClick={() => setPlaying(true)}
    >
      <img
        src={poster}
        alt={title}
        loading={eagerPoster ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={eagerPoster ? 'high' : 'low'}
      />
      <span className="lite-video-scrim" aria-hidden="true" />
      <span className="lite-video-play" aria-hidden="true">
        <svg viewBox="0 0 24 24">
          <path d="M8 5.5v13l11-6.5z" />
        </svg>
      </span>
      <span className="lite-video-label">{badge ?? '▶ 点击播放实机演示'}</span>
    </button>
  );
}
