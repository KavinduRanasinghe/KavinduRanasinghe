import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { profile } from '../data/profile';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <p className="footer-name">Kavindu Ranasinghe</p>
          <p className="footer-note">Software Engineer & Researcher</p>
        </div>
        <div className="footer-links" aria-label="Professional links">
          <a href={`mailto:${profile.email}`} aria-label="Email Kavindu"><Mail size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a>
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a>
          <a href={profile.website} target="_blank" rel="noreferrer" aria-label="Current portfolio"><ArrowUpRight size={18} /></a>
        </div>
      </div>
      <div className="container footer-bottom">© {new Date().getFullYear()} Kavindu Ranasinghe. All rights reserved.</div>
    </footer>
  );
}
