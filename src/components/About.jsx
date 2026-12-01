import { BookOpen, Code2, GraduationCap, MapPin } from 'lucide-react';
import { aboutData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const highlightIcons = [GraduationCap, BookOpen, MapPin, Code2];

export default function About() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="about" className="section section--alt" aria-labelledby="about-heading">
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Building Foundations in Software & AI"
          subtitle="A motivated B.Tech Computer Science (AI & ML) student eager to learn, build, and solve real-world problems."
          titleId="about-heading"
        />

        <div ref={ref} className={`about__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <article className="glass-card about__bio">
            {aboutData.paragraphs.map((text, index) => (
              <p key={index}>{text}</p>
            ))}
          </article>

          <div className="about__highlights">
            {aboutData.highlights.map((item, idx) => {
              const Icon = highlightIcons[idx % highlightIcons.length];
              return (
                <div key={item.label} className="glass-card about__stat">
                  <span className="about__stat-icon" aria-hidden="true">
                    <Icon size={19} />
                  </span>
                  <span className="about__stat-label">{item.label}</span>
                  <span className="about__stat-value">{item.value}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
