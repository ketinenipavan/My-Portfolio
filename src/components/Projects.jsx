import { projectsData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import ProjectCard from './ProjectCard';
import SectionHeader from './SectionHeader';

export default function Projects() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="projects" className="section" aria-labelledby="projects-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Projects"
          title="Featured Work"
          subtitle="A showcase of my web development projects and live work."
          titleId="projects-heading"
        />

        <div ref={ref} className={`projects__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
