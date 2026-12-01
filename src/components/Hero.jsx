import { ArrowRight, Download, Mail, MapPin, Sparkles } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  return (
    <section id="home" className="hero" aria-labelledby="hero-title">
      <div className="container hero__grid">
        <div>
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{personalInfo.role}</span>
          </div>

          <h1 id="hero-title" className="hero__title">
            Hi, I&apos;m <span className="gradient-text">{personalInfo.name}</span>
          </h1>

          <p className="hero__headline">{personalInfo.heroHeadline}</p>

          <p className="hero__summary">{personalInfo.heroSummary}</p>

          <div className="hero__cta">
            <a href="#projects" className="btn btn-primary">
              <span>View My Projects</span>
              <ArrowRight size={18} aria-hidden="true" />
            </a>

            <a href="#contact" className="btn btn-secondary">
              <Mail size={18} aria-hidden="true" />
              <span>Contact Me</span>
            </a>

            <a
              href={personalInfo.resumePath}
              download={personalInfo.resumeFileName}
              className="btn btn-ghost"
            >
              <Download size={18} aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>

          <div className="hero__meta">
            <span className="hero__meta-item">
              <MapPin size={16} aria-hidden="true" />
              <span>{personalInfo.location}</span>
            </span>
            <span className="hero__meta-item">
              <Sparkles size={16} aria-hidden="true" />
              <span>Open to Software &amp; Frontend Developer Opportunities</span>
            </span>
          </div>
        </div>

        <div className="hero__visual">
          <div className="hero__avatar-card">
            <div className="hero__avatar-frame">
              <img
                src={personalInfo.profileImage}
                alt="Pavan Ketineni working on a laptop"
                width="600"
                height="450"
                className="hero__avatar-img"
              />
            </div>
            <div className="hero__avatar-caption">
              <div>
                <div className="hero__avatar-name">{personalInfo.name}</div>
                <div className="hero__avatar-role">B.Tech CSE (AI &amp; ML)</div>
              </div>
              <span className="project-card__status">2023–2027</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
