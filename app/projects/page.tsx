import ProjectCard from '@/components/project/ProjectCard';
import { getAllProjects } from '@/lib/projects';
import type { ProjectMetadata } from '@/types/project';
import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects | Software Development Portfolio',
  description:
    'Explore a diverse collection of software projects by Matteo Bosshard, featuring high-performance applications in Rust, Java Spring Boot, and modern web frameworks.',
  alternates: {
    canonical: 'https://m4tt3o.dev/projects',
  },
  openGraph: {
    title: 'Projects | Matteo Bosshard Portfolio',
    description:
      'Technical projects showcasing expertise in Fullstack development, Rust, and Java.',
    url: 'https://m4tt3o.dev/projects',
    type: 'website',
  },
};

function ArchiveRow({ project }: { project: ProjectMetadata }) {
  const techStack = Array.isArray(project.techStack) ? project.techStack : [project.techStack];
  const absoluteLink = `/${project.slug}`;

  return (
    <Link href={absoluteLink} className="archive-list-item group">
      <div className="flex min-w-0 flex-1 flex-col gap-1 md:flex-row md:items-baseline md:gap-6">
        <span className="font-headline text-text-primary group-hover:text-primary text-base font-extrabold uppercase transition-colors duration-200 md:min-w-[220px] md:shrink-0 md:text-lg">
          {project.title}
        </span>
        <p className="text-text-secondary m-0 max-w-2xl text-sm leading-relaxed">
          {project.description}
        </p>
      </div>
      <div className="flex shrink-0 flex-wrap items-center gap-1.5 pt-1 md:pt-0">
        {techStack.map((tech) => (
          <span
            key={tech}
            className="border-outline text-text-secondary text-label-mono bg-surface-container-high group-hover:border-primary/60 border px-2 py-0.5 text-[0.7rem] tracking-wider uppercase transition-colors"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}

export default async function Projects() {
  const projects = await getAllProjects();

  const flagship = projects.filter((p) => p.tier === 'flagship');
  const standard = projects.filter((p) => p.tier === 'project');
  const archive = projects.filter((p) => p.tier === 'archive');

  return (
    <main>
      <section className="section-padding">
        {/* Page header */}
        <div className="border-primary mb-10 flex flex-col justify-between gap-4 border-b-2 pb-6 lg:flex-row lg:items-end">
          <h1 className="font-headline m-0 text-[clamp(2.5rem,7vw,4.5rem)] leading-none font-extrabold text-white uppercase">
            PROJECTS
          </h1>
        </div>

        {/* Flagship Systems */}
        {flagship.length > 0 && (
          <div className="mb-14">
            <div className="border-primary/40 mb-6 flex items-center border-b-2 pb-3">
              <h2 className="tier-section-label m-0">Flagship Systems</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {flagship.map((project) => (
                <ProjectCard
                  key={project.slug}
                  title={project.title}
                  description={project.description}
                  lang={project.techStack || 'Unknown'}
                  link={project.slug}
                  metrics={project.metrics}
                />
              ))}
            </div>
          </div>
        )}

        {/* Applications & Tools */}
        {standard.length > 0 && (
          <div className="mb-14">
            <div className="border-primary/40 mb-6 flex items-center border-b-2 pb-3">
              <h2 className="tier-section-label m-0">Applications & Tools</h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {standard.map((project) => (
                <ProjectCard
                  key={project.slug}
                  title={project.title}
                  description={project.description}
                  lang={project.techStack || 'Unknown'}
                  link={project.slug}
                />
              ))}
            </div>
          </div>
        )}

        {/* Legacy & Experiments */}
        {archive.length > 0 && (
          <div>
            <div className="border-outline-variant mb-6 flex items-center border-b-2 pb-3">
              <h2 className="tier-section-label m-0">Legacy & Experiments</h2>
            </div>
            <div className="flex flex-col gap-3">
              {archive.map((project) => (
                <ArchiveRow key={project.slug} project={project} />
              ))}
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
