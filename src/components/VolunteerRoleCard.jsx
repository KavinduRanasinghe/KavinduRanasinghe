import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ImageLightbox from './ImageLightbox';
import embsLogo from '../assets/volunteer/ieeeembssrilanka.jpeg';
import ieeeComputerSocietySypLogo from '../assets/volunteer/ieeecssyp.jpeg';
import ieeeComputerSocietyWuslLogo from '../assets/volunteer/ieee-cs-wusl.jpg';
import ieeeEducationWeekLogo from '../assets/volunteer/ieee-education-week-logo2x.webp';
import ieeeStudentBranchWuslLogo from '../assets/volunteer/ieeesbwusl.jpg';
import ieeeStudentsLogo from '../assets/volunteer/ieeestudent.webp';
import ieeeStemGrantLogo from '../assets/volunteer/ieeestemgrant.jpeg';
import saccSriLankaLogo from '../assets/volunteer/sacsrilanka_logo.jpg';
import sightSriLankaLogo from '../assets/volunteer/sight-sl-logo-HennGwis.png';
import sscsArduinoContestLogo from '../assets/volunteer/SSCS-AC Logo.avif';
import xtremeRegion10Logo from '../assets/volunteer/Xtreme-R10-Logo.png';
import xtreme19 from '../assets/volunteer/ieeextreme-19-logo-color.png';
import yesist12Logo from '../assets/volunteer/yesist12.jpeg';
import ypslLogo from '../assets/volunteer/ypsl-logo-rgb-1024x255.png';
import yplogo from '../assets/volunteer/IEEEYoungProfessionalsLogoTM_RGB_Stacked.jpg';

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

const roleLogos = {
  'ieee-yesist-region-lead-2027': yesist12Logo,
  'ieee-eab-trye-stem-grant-reviewer-2027': ieeeStemGrantLogo,
  'ieee-embs-assistant-secretary-2026': embsLogo,
  'ieee-cs-syp-techx-outreach-lead-2026': ieeeComputerSocietySypLogo,
  'ieee-slsac-technical-activities-vice-chair-2026': saccSriLankaLogo,
  'ieeextreme-20-region-10-co-lead-2026': xtremeRegion10Logo,
  'ieee-sscs-arduino-contest-chair-sri-lanka-2026': sscsArduinoContestLogo,
  'sdg-sprints-program-vice-chair-2025': sightSriLankaLogo,
  'ieee-mga-sac-industry-relations-2025': ieeeStudentsLogo,
  'ieeextreme-19-section-lead-2025': xtreme19,
  'ieee-slsac-membership-development-coordinator-2025': saccSriLankaLogo,
  'embs-axon-organizing-committee-2025': embsLogo,
  'embs-pv-content-manager-2025': embsLogo,
  'ieee-cs-sbc-wusl-founding-chair-2025': ieeeComputerSocietyWuslLogo,
  'ieee-education-week-ambassador-2025': ieeeEducationWeekLogo,
  'ieee-sb-wusl-webmaster-2024': ieeeStudentBranchWuslLogo,
  'ieeextreme-18-student-branch-ambassador-2024': ieeeStudentBranchWuslLogo,
  'wayaxtreme-3-event-chair-2024': ieeeStudentBranchWuslLogo,
  'ypsl-letstalk-program-team-2024': ypslLogo,
  'ypsl-career-compass-event-coordinator-2024': ypslLogo,
  'ieee-yp-green-legacy-global-region-lead-2026': yplogo,
};

export default function VolunteerRoleCard({ role }) {
  const [zoomedImage, setZoomedImage] = useState(null);
  const images = role.images?.length ? role.images : role.image ? [role.image] : [];
  const mark = getOrganizationMark(role.organization);
  const logo = roleLogos[role.id];
  const primaryLink = role.link || role.links?.[0]?.url;

  return (
    <>
      <article className="volunteer-card">
        <div className="volunteer-card-header">
          <h3>
            {primaryLink ? (
              <a className="title-link" href={primaryLink} target="_blank" rel="noreferrer">
                {role.role}<span className="volunteer-card-committee"> - {role.organization}</span> <ArrowUpRight size={16} />
              </a>
            ) : (
              <>{role.role}<span className="volunteer-card-committee"> - {role.organization}</span></>
            )}
          </h3>
          <div className={`volunteer-mark${logo ? ' has-logo' : ''}`} aria-hidden="true">
            {logo ? <img className="volunteer-role-logo" src={logo} alt="" /> : mark}
          </div>
        </div>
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
