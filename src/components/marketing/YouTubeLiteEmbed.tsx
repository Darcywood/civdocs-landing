'use client';

import { useState } from 'react';
import { youtubeEmbedUrl, youtubePosterUrl } from '@/data/videos';

export default function YouTubeLiteEmbed({ id, title }: { id: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  const posterUrl = youtubePosterUrl(id);
  const embedUrl = `${youtubeEmbedUrl(id)}?autoplay=1`;

  if (playing) {
    return (
      <div className="relative aspect-video w-full overflow-hidden rounded-2xl bg-black">
        <iframe
          src={embedUrl}
          title={title}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      className="group relative block aspect-video w-full overflow-hidden rounded-2xl bg-black text-left focus:outline-none focus:ring-2 focus:ring-[#FF8C32] focus:ring-offset-2"
      aria-label={`Play video: ${title}`}
    >
      {/* Native img keeps the poster URL exact and avoids a Next.js remote image config change. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={posterUrl}
        alt={`Poster for ${title}`}
        width={480}
        height={360}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover"
      />
      <span className="absolute inset-0 bg-black/25 transition-colors group-hover:bg-black/35" aria-hidden="true" />
      <span className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 shadow-lg">
          <svg className="ml-1 h-8 w-8 text-[#FF8C32]" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </span>
      </span>
    </button>
  );
}
