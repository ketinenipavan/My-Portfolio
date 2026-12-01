import { Calendar } from 'lucide-react';
import { educationData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

export default function Education() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Education"
          title="Academic Journey"
          subtitle="Consistent academic performance with a focus on Computer Science, Artificial Intelligence, and Machine Learning."
          titleId="education-heading"
        />

        <div ref={ref} className={`timeline reveal ${isVisible ? 'is-visible' : ''}`}>
          {educationData.map((item) => (
            <article key={item.id} className="timeline__item">
              <span className="timeline__dot" aria-hidden="true" />
              <div className="glass-card timeline__card">
                <div>
                  <span className="timeline__badge">{item.badge}</span>
                  <h3 className="timeline__degree">{item.degree}</h3>
                  <p className="timeline__institution">{item.institution}</p>
                </div>

                <div className="timeline__meta">
                  <span className="timeline__period">
                    <Calendar size={15} aria-hidden="true" />
                    <span>{item.period}</span>
                  </span>
                  <span className="timeline__status">{item.status}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
