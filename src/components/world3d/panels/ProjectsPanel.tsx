import { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Layers,
} from 'lucide-react';
import { PROJECT_ITEMS } from '@/data/world';
import { soundEffects } from '@/utils/sound';

export function ProjectsPanel() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [screenshotIndex, setScreenshotIndex] = useState(0);
  const [imageError, setImageError] = useState(false);
  const project = PROJECT_ITEMS[activeIndex] ?? PROJECT_ITEMS[0];

  useEffect(() => {
    setScreenshotIndex(0);
    setImageError(false);
  }, [activeIndex]);

  useEffect(() => {
    setImageError(false);
  }, [screenshotIndex]);

  if (!project) return null;

  const goPrev = () => {
    soundEffects.click();
    setActiveIndex((prev) =>
      prev === 0 ? PROJECT_ITEMS.length - 1 : prev - 1,
    );
  };

  const goNext = () => {
    soundEffects.click();
    setActiveIndex((prev) =>
      prev === PROJECT_ITEMS.length - 1 ? 0 : prev + 1,
    );
  };

  const activeScreenshot = project.screenshotUrls[screenshotIndex];

  return (
    <div className="space-y-4">
      {/* Interactive Project Selector */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex flex-1 gap-2 overflow-x-auto pb-1 custom-scrollbar sm:flex-wrap sm:overflow-visible sm:pb-0">
          {PROJECT_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                soundEffects.click();
                setActiveIndex(idx);
              }}
              className={`shrink-0 rounded-xl px-3 py-1.5 font-mono text-xs font-semibold transition ${
                idx === activeIndex
                  ? 'bg-gradient-to-r from-orange-500 to-rose-500 text-white shadow-md shadow-orange-500/20'
                  : 'border border-zinc-700 bg-zinc-900 text-zinc-300 hover:border-orange-500/60 hover:text-white'
              }`}
            >
              {String(idx + 1).padStart(2, '0')}. {item.name}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous project"
            className="rounded-lg border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-300 hover:border-orange-500 hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next project"
            className="rounded-lg border border-zinc-700 bg-zinc-900 p-1.5 text-zinc-300 hover:border-orange-500 hover:text-white"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Active Project Exhibition Card */}
      <article className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/80">
        {activeScreenshot && !imageError ? (
          <div className="relative border-b border-zinc-800 bg-zinc-900">
            <img
              src={activeScreenshot}
              alt={`${project.name} preview ${screenshotIndex + 1}`}
              className="h-48 w-full object-cover object-top sm:h-56"
              loading="lazy"
              onError={() => setImageError(true)}
            />
            {project.screenshotUrls.length > 1 && (
              <div className="absolute bottom-3 right-3 flex items-center gap-1.5 rounded-full border border-zinc-700 bg-zinc-950/85 px-2.5 py-1 backdrop-blur-md">
                {project.screenshotUrls.map((url, idx) => (
                  <button
                    key={`${url}-${idx}`}
                    type="button"
                    onClick={() => {
                      soundEffects.click();
                      setScreenshotIndex(idx);
                    }}
                    aria-label={`View screenshot ${idx + 1}`}
                    className={`h-2 w-2 rounded-full transition ${
                      idx === screenshotIndex
                        ? 'scale-125 bg-rose-400'
                        : 'bg-zinc-500 hover:bg-zinc-300'
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="flex h-40 flex-col items-center justify-center border-b border-zinc-800 bg-gradient-to-br from-orange-500/15 via-zinc-900 to-rose-500/15 p-6 text-center">
            <Layers className="h-8 w-8 text-orange-400" />
            <p className="mt-2 font-mono text-xs font-semibold text-zinc-200">
              {project.name} &mdash; Preview Stage
            </p>
          </div>
        )}

        <div className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="font-mono text-base font-bold text-white sm:text-lg">
              {project.name}
            </h3>
            {project.featured && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-orange-500 to-rose-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                Featured
              </span>
            )}
          </div>

          <p className="mt-1 font-mono text-xs font-medium text-orange-300">
            {project.summary}
          </p>
          <p className="mt-3 text-sm leading-relaxed text-zinc-300">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-zinc-700 bg-zinc-900 px-2.5 py-0.5 font-mono text-[11px] text-zinc-200"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap gap-3 border-t border-zinc-800 pt-4">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => soundEffects.click()}
                className="inline-flex items-center gap-1.5 rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 font-mono text-xs font-semibold text-zinc-200 transition hover:border-orange-500 hover:text-orange-300"
              >
                <FolderGit2 className="h-3.5 w-3.5 text-orange-400" />
                Code
              </a>
            )}
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => soundEffects.click()}
                className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-4 py-2 font-mono text-xs font-semibold text-white shadow-md shadow-orange-500/20 transition hover:opacity-95"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                Live Demo
              </a>
            )}
          </div>
        </div>
      </article>
    </div>
  );
}
