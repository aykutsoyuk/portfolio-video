import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Work",
  description: "Selected videos by Aykut Soyuk.",
};

type Aspect = "16:9" | "9:16";

type Video = {
  title: string;
  meta: string;
  thumbnail?: string;
  videoUrl?: string;
};

type Category = {
  id: string;
  name: string;
  description: string;
  aspect: Aspect;
  videos: Video[];
};

const categories: Category[] = [
  {
    id: "viral",
    name: "Viral",
    description: "Short-form that punched above its weight.",
    aspect: "9:16",
    videos: [
      {
        title: "Those hours when everything tastes so much better",
        meta: "8.3M views",
        thumbnail: "/thumbnails/viral-1.png",
        videoUrl: "https://www.instagram.com/reel/DCbLafNobab",
      },
      {
        title: "When boys' night day arrives...",
        meta: "5.3M views",
        thumbnail: "/thumbnails/viral-2.png",
        videoUrl: "https://www.instagram.com/reel/DUcv9fHjHpj",
      },
      {
        title: "I unintentionally created a drama between my mother and my wife because of an egg",
        meta: "2.2M views",
        thumbnail: "/thumbnails/viral-3.png",
        videoUrl: "https://www.instagram.com/reel/DPYT3QmDFY0",
      },
      // {
      //   title: "It's time to prepare breakfast for my wife",
      //   meta: "2.8M views",
      //   thumbnail: "/thumbnails/viral-4.png",
      //   videoUrl: "https://www.instagram.com/reel/DX1Cw56qcAl",
      // },
      // {
      //   title: "A healthy relationship arises from unhealthy decisions.",
      //   meta: "822K views",
      //   thumbnail: "/thumbnails/viral-5.png",
      //   videoUrl: "https://www.instagram.com/reel/DQOYcsvDI8Y",
      // },
    ],
  },
  {
    id: "ads",
    name: "Ad Style",
    description: "Branded work and commercial edits.",
    aspect: "9:16",
    videos: [
      {
        title: "Snakzy",
        meta: "Brand spot",
        thumbnail: "/thumbnails/ad-1.png",
        videoUrl: "https://drive.google.com/file/d/1XjlFosXjuYuPyN3452K5t6hEznlqA-8B/view?usp=drive_link",
      },
      {
        title: "Vue Skin",
        meta: "UGC style ad",
        thumbnail: "/thumbnails/ad-3.png",
        videoUrl: "https://drive.google.com/file/d/1EIHX7yfAWBjWHUr4okTrP3qyhpeYjyzr/view?usp=drive_link",
      },
      {
        title: "Spinpals",
        meta: "Product film",
        thumbnail: "/thumbnails/ad-2.png",
        videoUrl: "https://drive.google.com/file/d/1LTuXtlqm7iWJ0kUW-fpRR-M_62FL1glk/view?usp=drive_link",
      },
    ],
  },
  {
    id: "ai",
    name: "AI Generated Ads",
    description: "Stories built with generative tools.",
    aspect: "9:16",
    videos: [
      {
        title: "Klevie",
        meta: "Runway ML / Nano Banana 2",
        thumbnail: "/thumbnails/ai-3.png",
        videoUrl: "https://drive.google.com/file/d/1FSRPn3j-lU9fRh71rRSguhqDjYrREmLF/view?usp=sharing",
      },
      {
        title: "Online Therapy",
        meta: "Runway ML",
        thumbnail: "/thumbnails/ai-4.png",
        videoUrl: "https://drive.google.com/file/d/1cTnUr6F47pQzuVyBszD-FRnc4bo37N2I/view?usp=sharing",
      },
      {
        title: "Mrs. Quilty",
        meta: "ElevenLabs / Nano Banana 2",
        thumbnail: "/thumbnails/ai-1.png",
        videoUrl: "https://drive.google.com/file/d/1jNVAKwNtGi4lFKrB4IT_piBjvf71U7V2/view?usp=drive_link",
      },
      {
        title: "Dressly",
        meta: "Kling 3",
        thumbnail: "/thumbnails/ai-2.png",
        videoUrl: "https://drive.google.com/file/d/1Izc68JTAaTCiMUqKvVYgmapKvFnuqNMA/view?usp=drive_link",
      },
    ],
  },
  {
    id: "longform",
    name: "Long-form Storytelling",
    description: "Narrative pieces, documentary, vlog.",
    aspect: "16:9",
    videos: [
      {
        title: "A terrifying night in the car",
        meta: "106K views",
        thumbnail: "/thumbnails/longform-1.png",
        videoUrl: "https://www.youtube.com/watch?v=wud5tljKWJ0",
      },
      {
        title: "Baku VLOG",
        meta: "88K views",
        thumbnail: "/thumbnails/longform-2.png",
        videoUrl: "http://youtube.com/watch?v=sWxmbHBGbxE",
      },
      {
        title: "How not to camp",
        meta: "23K views",
        thumbnail: "/thumbnails/longform-3.png",
        videoUrl: "https://www.youtube.com/watch?v=oY6t0hdL6Qo",
      },
    ],
  },
  {
    id: "longform-doc",
    name: "Long-form Animation Focused",
    description: "Documentary, crypto.",
    aspect: "16:9",
    videos: [
      {
        title: "Crypto Insider",
        meta: "",
        thumbnail: "/thumbnails/longform-crypto.png",
        videoUrl: "https://drive.google.com/file/d/1EZ6JqwDfQL09gMH2bX90ERC7SbqpbUnW/view?usp=drive_link",
      },
    ],
  },
  {
    id: "thumbnail",
    name: "Thumbnails & AI Generated Visuals",
    description: "Visual assets for various projects, including thumbnails and AI-generated images.",
    aspect: "16:9",
    videos: [
      {
        title: "Make a spicy one",
        meta: "Adobe Photoshop",
        thumbnail: "/thumbnails/image-1.png",
      },
      {
        title: "The lowest-rated hotel",
        meta: "Adobe Photoshop",
        thumbnail: "/thumbnails/image-2.png",
      },
      {
        title: "Video podcast",
        meta: "Adobe Photoshop",
        thumbnail: "/thumbnails/image-3.png",
      },
      {
        title: "Mrs. Quilty",
        meta: "Nano Banana 2",
        thumbnail: "/thumbnails/image-ai-1.png",
      },
      {
        title: "Mrs. Quilty",
        meta: "Nano Banana 2",
        thumbnail: "/thumbnails/image-ai-2.png",
      },
    ],
  },
];

function VideoCard({ video, aspect }: { video: Video; aspect: Aspect }) {
  const aspectClass = aspect === "16:9" ? "aspect-video" : "aspect-[9/16]";

  const media = (
    <div
      className={`${aspectClass} w-full rounded-xl border border-border bg-surface overflow-hidden relative`}
    >
      {video.thumbnail ? (
        <Image
          src={video.thumbnail}
          alt={video.title}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center text-muted opacity-40 group-hover:opacity-100 transition-opacity">
          <svg
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </div>
      )}
      <div className="absolute inset-0 bg-gradient-to-tr from-white/[0.02] to-transparent pointer-events-none" />
    </div>
  );

  const caption = (
    <div className="mt-4 flex items-baseline justify-between gap-4">
      <h3 className="text-base font-medium">{video.title}</h3>
      {video.meta && (
        <span className="font-mono text-xs font-bold text-muted">{video.meta}</span>
      )}
    </div>
  );

  if (video.videoUrl) {
    return (
      <a
        href={video.videoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group block cursor-pointer"
      >
        {media}
        {caption}
      </a>
    );
  }

  return (
    <div className="group cursor-pointer">
      {media}
      {caption}
    </div>
  );
}

export default function WorkPage() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-24">
      <header className="mb-20">
        <p className="font-mono text-xs uppercase tracking-[0.3em] text-muted mb-6">
          Selected work
        </p>
        <h1 className="text-4xl sm:text-6xl font-semibold tracking-tight">
          Things I&apos;ve made.
        </h1>
      </header>

      <div className="space-y-24">
        {categories.map((category) => (
          <div key={category.id} id={category.id}>
            <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-8 pb-4 border-b border-border/60">
              <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                {category.name}
              </h2>
              <p className="text-sm text-muted">{category.description}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {category.videos.map((video, i) => (
                <VideoCard
                  key={`${category.id}-${i}`}
                  video={video}
                  aspect={category.aspect}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
