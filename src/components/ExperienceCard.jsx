import { BriefcaseBusiness, MapPin } from 'lucide-react';

export default function ExperienceCard({ item }) {
  return (
    <article className="experience-card">
      <div className="experience-card-heading">
        <div className={`experience-icon${item.logo ? ' has-logo' : ' logo-fallback'}`} aria-hidden="true">
          {item.logo ? <img className="organization-logo-image" src={item.logo} alt="" /> : item.logoLabel || <BriefcaseBusiness size={19} />}
        </div>
        <div className="experience-title-block">
          <h3>{item.role}</h3>
          <p>{item.organization}</p>
        </div>
        <span className="experience-period">{item.period}</span>
      </div>
      <p className="experience-summary">{item.summary}</p>
      <ul className="contribution-list">
        {item.contributions.map((contribution) => <li key={contribution}>{contribution}</li>)}
      </ul>
      <div className="experience-bottom">
        <span className="muted-meta"><MapPin size={14} /> {item.location}</span>
        <div className="tag-list">{item.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div>
      </div>
    </article>
  );
}
