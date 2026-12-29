import { ArrowUpRight, Github, FolderKanban } from 'lucide-react';

export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className="project-icon"><FolderKanban size={19} /></span>
        <span className="project-category">{project.category}</span>
      </div>
      <div className="project-card-body">
        <div className="project-title-row">
          <h3>{project.title}</h3>
          {project.link ? (
            <a href={project.link} target="_blank" rel="noreferrer" className="icon-link" aria-label={`Open ${project.title} repository`}>
              <Github size={18} />
            </a>
          ) : null}
        </div>
        <p className="project-description">{project.description}</p>
      </div>
      <div className="project-card-bottom">
        <div className="tag-list">
          {project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}
        </div>
        <div className="project-meta">
          <span>{project.period}</span>
          {project.link ? <a href={project.link} target="_blank" rel="noreferrer" className="text-link">View project <ArrowUpRight size={15} /></a> : null}
        </div>
      </div>
    </article>
  );
}
