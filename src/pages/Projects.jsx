import { useMemo, useState } from 'react';
import PageIntro from '../components/PageIntro';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

const filters = ['All', 'Software', 'AI / ML', 'IoT & Cloud', 'Research'];

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('All');
  const visibleProjects = useMemo(
    () => activeFilter === 'All' ? projects : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <PageIntro
        eyebrow="SELECTED WORK & RESEARCH"
        title="Projects"
        description="A collection of software engineering, AI/ML, IoT, and research projects. Each project highlights a problem space, approach, and the technologies involved."
      />
      <section className="content-section projects-page-section">
        <div className="filter-row" aria-label="Filter projects by category">
          {filters.map((filter) => (
            <button
              className={`filter-button${activeFilter === filter ? ' active' : ''}`}
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
          <span className="filter-count">{visibleProjects.length} {visibleProjects.length === 1 ? 'project' : 'projects'}</span>
        </div>
        <div className="project-grid">
          {visibleProjects.map((project) => <ProjectCard project={project} key={project.id} />)}
        </div>
        <p className="content-note">Some employer or client work is intentionally not shown here because its public-disclosure status has not been confirmed.</p>
      </section>
    </>
  );
}
