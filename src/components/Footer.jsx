import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__name">{personalInfo.name}</p>
          <p className="footer__role">Software Developer</p>
        </div>

        <div className="footer__socials" aria-label="Social links">
          <a
            href={personalInfo.emailHref}
            className="social-icon-btn"
            aria-label={`Email ${personalInfo.name}`}
            title={personalInfo.email}
          >
            <Mail size={18} aria-hidden="true" />
          </a>

          {personalInfo.socials.linkedin ? (
            <a
              href={personalInfo.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="LinkedIn Profile"
              title="LinkedIn"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          ) : (
            <a
              href="#contact"
              className="social-icon-btn"
              aria-label="LinkedIn profile placeholder in contact section"
              title="LinkedIn (Add link in Contact section)"
            >
              <Linkedin size={18} aria-hidden="true" />
            </a>
          )}

          {personalInfo.socials.github ? (
            <a
              href={personalInfo.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="social-icon-btn"
              aria-label="GitHub Profile"
              title="GitHub"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          ) : (
            <a
              href="#contact"
              className="social-icon-btn"
              aria-label="GitHub profile placeholder in contact section"
              title="GitHub (Add link in Contact section)"
            >
              <Github size={18} aria-hidden="true" />
            </a>
          )}
        </div>

        <p className="footer__copy">
          &copy; {currentYear} {personalInfo.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
