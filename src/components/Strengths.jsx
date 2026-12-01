import { BrainCircuit, Users, Zap } from 'lucide-react';
import { strengthsData } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const strengthIcons = {
  adaptability: Zap,
  teamwork: Users,
  'problem-solving': BrainCircuit,
};

export default function Strengths() {
  const [ref, isVisible] = useScrollReveal();

  return (
    <section id="strengths" className="section section--alt" aria-labelledby="strengths-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Strengths"
          title="How I Learn & Collaborate"
          subtitle="Core personal attributes I bring to software engineering teams and technical projects."
          titleId="strengths-heading"
        />

        <div ref={ref} className={`strengths__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          {strengthsData.map((strength) => {
            const Icon = strengthIcons[strength.id] || Zap;
            return (
              <article key={strength.id} className="glass-card strength-card">
                <span className="strength-card__icon" aria-hidden="true">
                  <Icon size={22} />
                </span>
                <h3 className="strength-card__title">{strength.title}</h3>
                <p className="strength-card__desc">{strength.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
