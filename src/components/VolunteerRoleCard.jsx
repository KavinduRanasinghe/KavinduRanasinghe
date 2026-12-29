import { useState } from 'react';
import { ArrowUpRight, Building2 } from 'lucide-react';
import ImageLightbox from './ImageLightbox';

function getOrganizationMark(organization) {
  const org = organization.toLowerCase();
  if (org.includes('yesist')) return 'YESIST';
  if (org.includes('tryengineering') || org.includes('eab')) return 'EAB';
  if (org.includes('ieeextreme')) return 'XTREME';
  if (org.includes('embs')) return 'EMBS';
  if (org.includes('computer society') || org.includes('cs ')) return 'IEEE CS';
  if (org.includes('sscs') || org.includes('solid-state')) return 'SSCS';
  if (org.includes('sight')) return 'SIGHT';
  if (org.includes('slsac') || org.includes('student activities committee')) return 'SLSAC';
  if (org.includes('ypsl') || org.includes('young professionals')) return 'IEEE YP';
  if (org.includes('mga')) return 'MGA';
  if (org.includes('microsoft')) return 'MSFT';
  if (org.includes('seds')) return 'SEDS';
  if (org.includes('stemup')) return 'STEMUP';
  if (org.includes('ieee')) return 'IEEE';
  return 'VOL';
}

export default function VolunteerRoleCard({ role }) {
  const [zoomedImage, setZoomedImage] = useState(null);
  const images = role.images?.length ? role.images : role.image ? [role.image] : [];
  const mark = getOrganizationMark(role.organization);
  const primaryLink = role.link || role.links?.[0]?.url;

  return (
    <>
      <article className="volunteer-card">
        <div className="volunteer-card-header">
          <h3>
            {primaryLink ? (
              <a className="title-link" href={primaryLink} target="_blank" rel="noreferrer">
                {role.role} <ArrowUpRight size={16} />
              </a>
            ) : (
              role.role
            )}
          </h3>
          <div className="volunteer-mark" aria-hidden="true">{mark}</div>
        </div>
        <p className="volunteer-organization"><Building2 size={15} /> {role.organization}</p>
        <p className="volunteer-description">{role.description}</p>
        {role.highlights?.length ? (
          <ul className="role-highlights">
            {role.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
          </ul>
        ) : null}
        {role.links?.length > 1 ? (
          <div className="volunteer-links-row print-hide">
            {role.links.map((item) => (
              <a key={item.url} className="text-link" href={item.url} target="_blank" rel="noreferrer">
                {item.label} <ArrowUpRight size={14} />
              </a>
            ))}
          </div>
        ) : null}
        {images.length > 0 ? (
          <div className={`volunteer-card-gallery ${images.length === 1 ? 'single' : ''}`}>
            {images.map((src, index) => {
              const caption = `${role.role} — ${role.organization}`;
              return (
                <figure className="volunteer-card-figure" key={src}>
                  <button
                    type="button"
                    className="volunteer-card-media zoomable-media"
                    onClick={() => setZoomedImage({ src, alt: `${caption} (${index + 1})` })}
                    aria-label={`Zoom image ${index + 1} for ${role.role}`}
                  >
                    <img
                      className="volunteer-card-image"
                      src={src}
                      alt={`${caption} (${index + 1})`}
                      loading="lazy"
                    />
                  </button>
                  <figcaption className="media-caption">{caption}</figcaption>
                </figure>
              );
            })}
          </div>
        ) : null}
      </article>
      <ImageLightbox
        src={zoomedImage?.src}
        alt={zoomedImage?.alt}
        onClose={() => setZoomedImage(null)}
      />
    </>
  );
}
