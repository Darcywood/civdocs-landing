'use client';

import YouTubeLiteEmbed from '@/components/marketing/YouTubeLiteEmbed';
import { escapeJsonLd, getVideosForPath, tutorialVideos, videoObjectJsonLd } from '@/data/videos';

export default function PageVideos({
  path,
  heading = 'Watch the tutorial',
}: {
  path: string;
  heading?: string;
}) {
  const videos = path === '/video-tutorials' ? tutorialVideos : getVideosForPath(path);
  if (videos.length === 0) return null;

  const headingId = `page-videos-${path.replace(/\W+/g, '-')}`;

  return (
    <section className="bg-[#FFFEFB] py-12 sm:py-16" aria-labelledby={headingId}>
      {videos.map((video) => (
        <script
          key={`jsonld-${video.id}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: escapeJsonLd(videoObjectJsonLd(video)) }}
        />
      ))}
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-3xl">
          <h2
            id={headingId}
            className="mb-3 text-3xl font-semibold tracking-tight text-[#1E1E1E] sm:text-4xl"
          >
            {heading}
          </h2>
          <p className="mb-8 text-lg leading-relaxed text-gray-600">
            {videos.length === 1
              ? 'A short CivDocs tutorial that matches this page.'
              : 'Short CivDocs tutorials that match this page.'}
          </p>
        </div>
        <div className={`grid gap-8 ${videos.length > 1 ? 'lg:grid-cols-2' : 'max-w-3xl'}`}>
          {videos.map((video) => (
            <article key={video.id} className="rounded-2xl border border-orange-100 bg-white p-4 shadow-sm sm:p-5">
              <YouTubeLiteEmbed id={video.id} title={video.title} />
              <h3 className="mt-4 text-lg font-semibold text-[#1E1E1E]">{video.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{video.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
