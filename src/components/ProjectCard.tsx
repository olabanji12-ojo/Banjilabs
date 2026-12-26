import { Play } from 'lucide-react';
import type { Project } from '../data/projects';

interface ProjectCardProps {
  project: Project;
  onSelect: (project: Project) => void;
}

export function ProjectCard({ project, onSelect }: ProjectCardProps) {
  return (
    <article className="group flex flex-col">
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Play ${project.title}`}
        className="w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
      >
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-surface-muted">
          <img
            src={project.posterUrl}
            alt={`${project.title} video thumbnail`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
          />

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-ink/15 transition-colors duration-200 group-hover:bg-ink/25"
          />

          <span
            aria-hidden="true"
            className="absolute top-1/2 left-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink transition-all duration-200 group-hover:scale-105 group-hover:bg-brand group-hover:text-white"
          >
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>

        <div className="mt-4">
          <h3 className="font-display text-lg font-medium tracking-[-0.015em] text-ink transition-colors duration-150 group-hover:text-brand sm:text-xl">
            {project.title}
          </h3>
          <p className="mt-1 font-sans text-sm text-ink-muted">
            {project.category}
          </p>
        </div>
      </button>
    </article>
  );
}
