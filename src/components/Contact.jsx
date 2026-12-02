import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  LoaderCircle,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import SectionHeader from './SectionHeader';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function validateForm(values) {
  const errors = {};
  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message should be at least 10 characters.';
  }

  return errors;
}

export default function Contact() {
  const [ref, isVisible] = useScrollReveal();
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState(null);
  const [socialNotice, setSocialNotice] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (feedback) {
      setFeedback(null);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFeedback({
        type: 'error',
        text: 'Please fix the highlighted fields before submitting.',
      });
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(result?.error || 'Unable to send your message. Please try again.');
      }
      if (result?.message !== 'Your message has been sent.') {
        throw new Error('Unable to verify that your message was sent. Please try again.');
      }

      setFeedback({
        type: 'success',
        text: "Thank you! Your message has been sent successfully. I'll get back to you soon.",
      });
      setFormData(initialForm);
    } catch (error) {
      setFeedback({
        type: 'error',
        text:
          error instanceof Error
            ? error.message
            : `Unable to send your message. Please email ${personalInfo.email} directly.`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSocialPlaceholder = (platform) => {
    setSocialNotice(
      `${platform} profile link placeholder — add your ${platform} URL in src/data/portfolioData.js.`
    );
  };

  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="container">
        <SectionHeader
          eyebrow="Contact Me"
          title="Let's Connect"
          subtitle="Open to internships, entry-level software developer, and frontend developer opportunities."
          titleId="contact-heading"
        />

        <div ref={ref} className={`contact__grid reveal ${isVisible ? 'is-visible' : ''}`}>
          <aside className="glass-card contact__info-card" aria-label="Contact details">
            <div>
              <h3 className="contact__info-title">Contact Information</h3>
              <p className="contact__info-subtitle">
                Reach out directly via email or phone, or connect through the form.
              </p>
            </div>

            <div className="contact__items">
              <a href={personalInfo.emailHref} className="contact__item">
                <span className="contact__item-icon" aria-hidden="true">
                  <Mail size={19} />
                </span>
                <div>
                  <span className="contact__item-label">Email</span>
                  <span className="contact__item-value">{personalInfo.email}</span>
                </div>
              </a>

              <a href={personalInfo.phoneHref} className="contact__item">
                <span className="contact__item-icon" aria-hidden="true">
                  <Phone size={19} />
                </span>
                <div>
                  <span className="contact__item-label">Phone</span>
                  <span className="contact__item-value">{personalInfo.phone}</span>
                </div>
              </a>

              <div className="contact__item">
                <span className="contact__item-icon" aria-hidden="true">
                  <MapPin size={19} />
                </span>
                <div>
                  <span className="contact__item-label">Location</span>
                  <span className="contact__item-value">{personalInfo.location}</span>
                </div>
              </div>
            </div>

            <div>
              <span className="contact__item-label" style={{ marginBottom: '10px' }}>
                Profiles (Placeholders)
              </span>
              <div className="contact__socials">
                {personalInfo.socials.linkedin ? (
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary btn-sm"
                  >
                    <Linkedin size={16} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    onClick={() => handleSocialPlaceholder('LinkedIn')}
                  >
                    <Linkedin size={16} aria-hidden="true" />
                    <span>LinkedIn</span>
                  </button>
                )}

                {personalInfo.socials.github ? (
                  <a
                    href={personalInfo.socials.github}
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
                    onClick={() => handleSocialPlaceholder('GitHub')}
                  >
                    <Github size={16} aria-hidden="true" />
                    <span>GitHub</span>
                  </button>
                )}
              </div>

              {socialNotice && (
                <p className="project-card__notice" role="status" style={{ marginTop: '12px' }}>
                  {socialNotice}
                </p>
              )}
            </div>
          </aside>

          <div className="glass-card contact__form-card">
            <form className="contact__form" onSubmit={handleSubmit} noValidate>
              <input
                name="website"
                type="text"
                value={formData.website}
                onChange={handleChange}
                tabIndex="-1"
                autoComplete="off"
                aria-hidden="true"
                className="contact__honeypot"
              />
              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="contact-name" className="form-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={120}
                    autoComplete="name"
                    className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'error-name' : undefined}
                    required
                  />
                  {errors.name && (
                    <span id="error-name" className="form-error">
                      {errors.name}
                    </span>
                  )}
                </div>

                <div className="form-field">
                  <label htmlFor="contact-email" className="form-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={254}
                    autoComplete="email"
                    className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'error-email' : undefined}
                    required
                  />
                  {errors.email && (
                    <span id="error-email" className="form-error">
                      {errors.email}
                    </span>
                  )}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="contact-subject" className="form-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  placeholder="Opportunity, collaboration, or inquiry"
                  value={formData.subject}
                  onChange={handleChange}
                  maxLength={160}
                  className={`form-input ${errors.subject ? 'form-input--error' : ''}`}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'error-subject' : undefined}
                  required
                />
                {errors.subject && (
                  <span id="error-subject" className="form-error">
                    {errors.subject}
                  </span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="contact-message" className="form-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  placeholder="Write your message here..."
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={5000}
                  className={`form-textarea ${errors.message ? 'form-textarea--error' : ''}`}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'error-message' : undefined}
                  required
                />
                {errors.message && (
                  <span id="error-message" className="form-error">
                    {errors.message}
                  </span>
                )}
              </div>

              {feedback && (
                <div
                  className={`form-feedback ${
                    feedback.type === 'success'
                      ? 'form-feedback--success'
                      : 'form-feedback--error'
                  }`}
                  role={feedback.type === 'error' ? 'alert' : 'status'}
                >
                  {feedback.type === 'success' ? (
                    <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  ) : (
                    <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} />
                  )}
                  <div>
                    <div>{feedback.text}</div>
                  </div>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmitting}
                  aria-busy={isSubmitting}
                >
                  {isSubmitting ? (
                    <LoaderCircle
                      size={17}
                      aria-hidden="true"
                      className="contact__spinner"
                    />
                  ) : (
                    <Send size={17} aria-hidden="true" />
                  )}
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
