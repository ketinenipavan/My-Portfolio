import { useScrollReveal } from '../hooks/useScrollReveal';

export default function SectionHeader({ eyebrow, title, subtitle, titleId }) {
  const [ref, isVisible] = useScrollReveal();

  return (
    <header ref={ref} className={`section-header reveal ${isVisible ? 'is-visible' : ''}`}>
      {eyebrow && <span className="section-eyebrow">{eyebrow}</span>}
      <h2 id={titleId} className="section-title">
        {title}
      </h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </header>
  );
}
