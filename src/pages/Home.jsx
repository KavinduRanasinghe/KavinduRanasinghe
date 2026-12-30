import { ArrowRight, ArrowUpRight, BadgeDollarSign, Briefcase, Building2, FolderKanban, Github, HeartHandshake, Linkedin, Mail, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { profile } from '../data/profile';
import { projects } from '../data/projects';
import { volunteerRoles } from '../data/volunteerRoles';

const LEADERSHIP_PATTERN = /(lead|chair|coordinator|secretary|ambassador|webmaster)/i;
const leadershipRolesCount = volunteerRoles.filter((role) => LEADERSHIP_PATTERN.test(role.role)).length;

function getParentOrganization(organization) {
  const name = organization.toLowerCase();
  if (name.includes('ieee') || name.includes('embs') || name.includes('ypsl') || name.includes('young professionals')) return 'IEEE';
  if (name.includes('microsoft') || name.includes('mlsa')) return 'MLSA';
  if (name.includes('seds')) return 'SEDS';
  if (name.includes('stemup')) return 'STEMUP';
  if (name.includes('world food forum')) return 'World Food Forum';
  if (name.includes('aiesec')) return 'AIESEC';
  return organization.trim().toLowerCase();
}

const volunteerOrganizationCount = new Set(volunteerRoles.map((role) => getParentOrganization(role.organization))).size;
const ieeeFundingUsd = volunteerRoles.reduce((total, role) => total + (role.fundingUsd || 0), 0);

const highlights = [
  { value: '4+', label: 'Software years', icon: Briefcase },
  { value: `${projects.length}`, label: 'Projects', icon: FolderKanban },
  { value: `${volunteerRoles.length}`, label: 'Volunteer roles', icon: HeartHandshake },
  { value: `${volunteerOrganizationCount}`, label: 'Organizations', icon: Building2 },
  { value: `${leadershipRolesCount}`, label: 'Leadership', icon: Trophy },
  { value: `USD ${ieeeFundingUsd.toLocaleString()}+`, label: 'IEEE funding', icon: BadgeDollarSign },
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

      <section className="metrics-grid metrics-grid-six" aria-label="Portfolio highlights">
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
