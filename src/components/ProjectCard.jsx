import { useState } from 'react';
import { ExternalLink, FolderGit2, Github } from 'lucide-react';

export default function ProjectCard({ project }) {
  const [notice, setNotice] = useState('');

  const handleMissingLink = (linkType) => {
    setNotice(
      `${linkType} link placeholder for "${project.title}" — add your URL in src/data/portfolioData.js when ready.`
    );
  };

  return (
    <article className="glass-card project-card">
      <div>
        <div className="project-card__top">
          <span className="project-card__icon" aria-hidden="true">
            <FolderGit2 size={21} />
          </span>
          <span className="project-card__status">{project.statusLabel}</span>
        </div>

        <div className="project-card__category">{project.category}</div>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__description">{project.description}</p>

        <div>
          <span className="project-card__tech-label">Technologies Used</span>
          <div className="project-card__tech-list">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className={`project-card__tech-pill ${
                  project.isPlaceholderTech ? 'project-card__tech-pill--placeholder' : ''
                }`}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div>
        <div className="project-card__actions">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-secondary btn-sm"
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => handleMissingLink('GitHub')}
            >
              <Github size={16} aria-hidden="true" />
              <span>GitHub</span>
            </button>
          )}

          {project.liveDemoUrl ? (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-ghost btn-sm"
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>Live Demo</span>
            </a>
          ) : (
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={() => handleMissingLink('Live Demo')}
            >
              <ExternalLink size={16} aria-hidden="true" />
              <span>Live Demo</span>
            </button>
          )}
        </div>

        {notice && (
          <p className="project-card__notice" role="status" style={{ marginTop: '12px' }}>
            {notice}
          </p>
        )}
      </div>
    </article>
  );
}
