import { Code, Database, Globe, Wrench } from 'lucide-react';
import { skillCategories } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const categoryIcons = {
  languages: Code,
  web: Globe,
  tools: Wrench,
  core: Database,
};

export default function Skills() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="skills" className="section section--alt" aria-labelledby="skills-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Technical Skills"
          title="Languages, Web Tech & Core Tools"
          subtitle="Technologies and core computer science fundamentals I work with across software and web development."
          titleId="skills-heading"
        />

        <div ref={ref} className={`skills__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {skillCategories.map((category) => {
            const Icon = categoryIcons[category.id] || Code;
            return (
              <article key={category.id} className="glass-card skill-group">
                <div className="skill-group__head">
                  <span className="skill-group__icon" aria-hidden="true">
                    <Icon size={21} />
                  </span>
                  <div>
                    <h3 className="skill-group__title">{category.title}</h3>
                    <p className="skill-group__subtitle">{category.subtitle}</p>
                  </div>
                </div>

                <div className="skill-list">
                  {category.skills.map((skill) => (
                    <div key={skill.name} className="skill-chip">
                      <span className="skill-chip__name">{skill.name}</span>
                      <span className="skill-chip__tag">{skill.tag}</span>
                    </div>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
