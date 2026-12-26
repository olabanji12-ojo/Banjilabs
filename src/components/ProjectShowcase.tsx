import { useCallback, useState } from 'react';
import { PROJECTS, type Project } from '../data/projects';
import { ProjectCard } from './ProjectCard';
import { VideoModal } from './VideoModal';
import { Reveal, StaggerGroup, StaggerItem } from './Motion';

export function ProjectShowcase() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const handleClose = useCallback(() => {
    setSelectedProject(null);
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="bg-white"
    >
      <div className="mx-auto max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 lg:px-12 lg:py-28">
        <Reveal>
          <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
            <h2
              id="projects-heading"
              className="font-display text-[clamp(2rem,3.6vw,3rem)] leading-[1.1] font-medium tracking-[-0.025em] text-ink"
            >
              See what&apos;s possible with AI.
            </h2>

            <p className="max-w-[44ch] font-sans text-base leading-[1.65] text-ink-muted sm:text-[1.0625rem]">
              From animated stories to promotional videos, explore what creativity
              and artificial intelligence can help us achieve.
            </p>
          </div>
        </Reveal>

        <StaggerGroup
          stagger={0.07}
          className="mt-12 grid grid-cols-1 gap-x-7 gap-y-12 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14"
        >
          {PROJECTS.map((project) => (
            <StaggerItem key={project.id}>
              <ProjectCard
                project={project}
                onSelect={setSelectedProject}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>

      <VideoModal project={selectedProject} onClose={handleClose} />
    </section>
  );
}
