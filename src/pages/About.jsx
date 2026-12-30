import { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Check,
  Copy,
  Download,
  Facebook,
  Github,
  GraduationCap,
  ImageDown,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
} from 'lucide-react';
import PageIntro from '../components/PageIntro';
import SectionHeading from '../components/SectionHeading';
import ExperienceCard from '../components/ExperienceCard';
import ImageLightbox from '../components/ImageLightbox';
import { profile, skillGroups } from '../data/profile';
import { academics, certifications } from '../data/academics';
import { experience } from '../data/experience';
import { achievements } from '../data/achievements';

export default function About() {
  const [bioCopied, setBioCopied] = useState(false);
  const [zoomedImage, setZoomedImage] = useState(null);

  const handleCopyBio = async () => {
    try {
      await navigator.clipboard.writeText(profile.shortIntroduction);
      setBioCopied(true);
      setTimeout(() => setBioCopied(false), 2000);
    } catch {
      setBioCopied(false);
    }
  };

  return (
    <>
      <PageIntro
        eyebrow="GET TO KNOW ME"
        title="About"
        description="My academic background, professional experience, and the milestones that have shaped my journey in technology."
      />

      <section className="about-intro-grid">
        <div className="about-summary">
          <h2>A little about me</h2>
          <p>{profile.introduction}</p>
          <p>I value thoughtful engineering, continuous learning, and sharing knowledge with the communities around me.</p>
          <div className="about-action-row print-hide">
            <a
              className="button button-secondary"
              href={profile.image}
              download="Kavindu-Ranasinghe-Profile.png"
            >
              <ImageDown size={16} /> Download Profile Image
            </a>
            <button
              type="button"
              className="button button-secondary"
              onClick={handleCopyBio}
            >
              {bioCopied ? <Check size={16} /> : <Copy size={16} />}
              {bioCopied ? 'Short Bio Copied' : 'Copy Short Bio'}
            </button>
            <button
              type="button"
              className="button button-primary"
              onClick={() => window.print()}
            >
              <Download size={16} /> CV (PDF)
            </button>
          </div>
        </div>
        <aside className="quick-info-card">
          <h3>Profiles &amp; Contact</h3>
          <p><MapPin size={16} /> {profile.location}</p>
          <p><Mail size={16} /> <a href={`mailto:${profile.email}`}>{profile.email}</a></p>
          <p><Linkedin size={16} /> <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></p>
          <p><Github size={16} /> <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></p>
          <p><Instagram size={16} /> <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram</a></p>
          <p><Facebook size={16} /> <a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook</a></p>
        </aside>
      </section>

      <section className="content-section about-two-column" id="career-education">
        <div id="experience">
          <SectionHeading eyebrow="PROFESSIONAL JOURNEY" title="Career" />
          <div className="experience-list">
            {experience.map((item) => <ExperienceCard item={item} key={item.id} />)}
          </div>
        </div>

        <div id="academics">
          <SectionHeading eyebrow="EDUCATION" title="Education" />
          <div className="academics-list">
            {academics.map((item) => (
              <article className="academic-card" key={item.id}>
                <span className={`academic-icon${item.logo ? ' has-logo' : ' logo-fallback'}`} aria-hidden="true">
                  {item.logo ? <img className="organization-logo-image" src={item.logo} alt="" /> : item.logoLabel || <GraduationCap size={21} />}
                </span>
                <div className="academic-main">
                  <div className="academic-header-row">
                    <h3>{item.qualification}</h3>
                    <span className="academic-period">{item.period}</span>
                  </div>
                  <p>{item.institution}</p>
                  {item.details?.length ? (
                    <ul className="academic-details">
                      {item.details.map((detail) => <li key={detail}>{detail}</li>)}
                    </ul>
                  ) : null}
                  {item.result ? <span className="academic-result"><BadgeCheck size={14} /> {item.result}</span> : null}
                  {item.image ? (
                    <button
                      type="button"
                      className="academic-media zoomable-media"
                      onClick={() => setZoomedImage({ src: item.image, alt: `${item.qualification}, ${item.institution}` })}
                      aria-label={`Zoom ${item.qualification} image`}
                    >
                      <img src={item.image} alt={`${item.qualification}, ${item.institution}`} loading="lazy" />
                    </button>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section" id="achievements">
        <SectionHeading eyebrow="RECOGNITION" title="Honors &amp; Awards" />
        <div className="achievement-grid">
          {achievements.map((item) => (
            <article className="achievement-card" key={item.id}>
              <div className="achievement-card-top">
                {item.badgeImage ? (
                  <img className="achievement-badge" src={item.badgeImage} alt={`${item.title} badge`} loading="lazy" />
                ) : (
                  <span className="achievement-icon"><Award size={19} /></span>
                )}
                {item.year ? <span className="achievement-year">{item.year}</span> : null}
              </div>
              <h3>
                {item.link ? (
                  <a className="title-link" href={item.link} target="_blank" rel="noreferrer">
                    {item.title} <ArrowUpRight size={17} />
                  </a>
                ) : (
                  item.title
                )}
              </h3>
              <p className="achievement-context">
                {item.context}{item.issued ? ` · Issued ${item.issued}` : ''}
              </p>
              <p className="achievement-description">{item.description}</p>
              {item.verificationLink ? (
                <a className="text-link achievement-verify-link" href={item.verificationLink} target="_blank" rel="noopener noreferrer">
                  Verify Credential <ArrowUpRight size={15} />
                </a>
              ) : null}
              {item.images?.length ? (
                <div className="achievement-images">
                  {item.images.map((src, index) => (
                    <button
                      type="button"
                      className="zoomable-media"
                      key={src}
                      onClick={() => setZoomedImage({ src, alt: `${item.title} ${index + 1}` })}
                      aria-label={`Zoom ${item.title} image ${index + 1}`}
                    >
                      <img
                        src={src}
                        alt={`${item.title} ${index + 1}`}
                        loading="lazy"
                      />
                    </button>
                  ))}
                </div>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="content-section" id="certifications">
        <SectionHeading eyebrow="CREDENTIALS" title="Certifications" />
        <div className="certification-grid">
          {certifications.map((item) => (
            <article className="certification-card" key={item.id}>
              <span className="certification-icon"><BookOpen size={18} /></span>
              <div className="certification-body">
                <h3>
                  {item.link ? (
                    <a className="title-link" href={item.link} target="_blank" rel="noreferrer">
                      {item.name} <ArrowUpRight size={15} />
                    </a>
                  ) : (
                    item.name
                  )}
                </h3>
                <p>{item.issuer}{item.issued ? ` · ${item.issued}` : ''}</p>
                {item.credentialId ? <p className="certification-id">Credential ID: {item.credentialId}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="content-section">
        <SectionHeading eyebrow="TECHNICAL TOOLKIT" title="Skills &amp; Technologies" />
        <div className="skill-groups">
          {skillGroups.map((group) => (
            <article className="skill-group" key={group.title}>
              <h3>{group.title}</h3>
              <div className="tag-list">{group.skills.map((skill) => <span className="tag" key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </section>
      <ImageLightbox
        src={zoomedImage?.src}
        alt={zoomedImage?.alt}
        onClose={() => setZoomedImage(null)}
      />
    </>
  );
}
