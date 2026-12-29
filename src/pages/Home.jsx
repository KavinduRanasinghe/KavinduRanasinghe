import { ArrowRight, ArrowUpRight, Award, Briefcase, DollarSign, FolderKanban, Github, Linkedin, Mail, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { volunteerRoles } from '../data/volunteerRoles';

const LEADERSHIP_PATTERN = /(lead|chair|coordinator|secretary|ambassador|webmaster)/i;
const leadershipRolesCount = volunteerRoles.filter((role) => LEADERSHIP_PATTERN.test(role.role)).length;

const highlights = [
  { value: '4+', label: 'Years in professional software work', icon: Briefcase },
  { value: `${projects.length}`, label: 'Projects completed', icon: FolderKanban },
  { value: `${volunteerRoles.length}`, label: 'Volunteering roles held', icon: Users },
  { value: `${leadershipRolesCount}`, label: 'Leadership roles', icon: Award },
  { value: 'USD 5,200+', label: 'IEEE funds', icon: DollarSign },
];

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-copy">
          <p className="eyebrow">{profile.role.toUpperCase()}</p>
          <h1>Kavindu<br /><span>Ranasinghe</span></h1>
          <p className="hero-description">{profile.shortIntroduction}</p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/projects">Explore projects <ArrowRight size={17} /></Link>
            <Link className="button button-secondary" to="/about">About me <ArrowUpRight size={17} /></Link>
          </div>
          <div className="social-links">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>
        <div className="hero-visual">
          <div className="portrait-backdrop" />
          <img className="hero-portrait" src={profile.image} alt="Portrait of Kavindu Ranasinghe" />
        </div>
      </section>

      <section className="metrics-grid metrics-grid-five" aria-label="Portfolio highlights">
        {highlights.map(({ value, label, icon: Icon }) => (
          <div className="metric-item" key={label}>
            <span className="metric-icon"><Icon size={20} /></span>
            <div><strong>{value}</strong><span>{label}</span></div>
          </div>
        ))}
      </section>

      <section className="contact-strip">
        <div>
          <p className="eyebrow">LET’S CONNECT</p>
          <h2>Have a project or an idea in mind?</h2>
          <p>Get in touch to discuss software engineering, research, or community initiatives.</p>
        </div>
        <a className="button button-primary" href={`mailto:${profile.email}`}>Contact me <ArrowRight size={17} /></a>
      </section>
    </>
  );
}
