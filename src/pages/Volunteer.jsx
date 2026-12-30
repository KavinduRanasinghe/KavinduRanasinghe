import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, Check, Download, Link2, Users } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import PageIntro from '../components/PageIntro';
import SectionHeading from '../components/SectionHeading';
import VolunteerRoleCard from '../components/VolunteerRoleCard';
import { ieeeFunding, travelGrants } from '../data/ieeeFunding';
import { volunteerRoles, volunteerYears, undatedVolunteerRoles } from '../data/volunteerRoles';

const filters = ['All', 'IEEE', 'Other'];

function isIeeeRole(role) {
  const text = `${role.organization} ${role.role}`.toLowerCase();
  return (
    text.includes('ieee') ||
    text.includes('embs') ||
    text.includes('ypsl') ||
    text.includes('slsac') ||
    text.includes('sscs')
  );
}

export default function Volunteer() {
  const location = useLocation();
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeYear, setActiveYear] = useState('All');
  const [expandedYears, setExpandedYears] = useState(() => new Set(volunteerYears));
  const [fundingLinkStatus, setFundingLinkStatus] = useState('');

  useEffect(() => {
    const roleId = decodeURIComponent(location.hash.slice(1));
    if (!roleId) return undefined;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(roleId)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.hash]);

  const filteredRoles = useMemo(() => {
    return volunteerRoles.filter((role) => {
      const orgMatch =
        activeFilter === 'All' ||
        (activeFilter === 'IEEE' ? isIeeeRole(role) : !isIeeeRole(role));
      const yearMatch = activeYear === 'All' || role.year === Number(activeYear);
      return orgMatch && yearMatch;
    });
  }, [activeFilter, activeYear]);

  const filteredUndatedRoles = useMemo(() => {
    if (activeYear !== 'All') return [];
    if (activeFilter === 'All') return undatedVolunteerRoles;
    if (activeFilter === 'IEEE') return undatedVolunteerRoles.filter(isIeeeRole);
    return undatedVolunteerRoles.filter((role) => !isIeeeRole(role));
  }, [activeFilter, activeYear]);

  const rolesByYear = useMemo(
    () =>
      volunteerYears
        .map((year) => ({
          year,
          roles: filteredRoles.filter((role) => role.year === year),
        }))
        .filter((group) => group.roles.length > 0),
    [filteredRoles],
  );

  const toggleYear = (year) => {
    setExpandedYears((previous) => {
      const next = new Set(previous);
      if (next.has(year)) next.delete(year);
      else next.add(year);
      return next;
    });
  };

  const copyFundingLink = async () => {
    const fundingUrl = new URL(window.location.href);
    fundingUrl.hash = 'ieee-funding';

    try {
      await navigator.clipboard.writeText(fundingUrl.toString());
      setFundingLinkStatus('Funding link copied.');
    } catch {
      setFundingLinkStatus('Could not copy the funding link. Check clipboard permissions.');
    }
  };

  const totalVisible = filteredRoles.length + filteredUndatedRoles.length;

  return (
    <>
      <PageIntro
        eyebrow="COMMUNITY & LEADERSHIP"
        title="Volunteer journey"
        description="A year-wise record of my volunteer, leadership, outreach, and student-community roles. Every role has its own card and contribution summary."
      />
      <div className="volunteer-print-header">
        <h1>Kavindu Ranasinghe, Volunteer &amp; Leadership CV</h1>
        <p>kavinduranasinghe@ieee.org · IEEE Membership ID: 98708717 · linkedin.com/in/kavindu-ranasinghe</p>
      </div>
      <section className="volunteer-overview">
        <div className="volunteer-overview-icon"><Users size={23} /></div>
        <div className="volunteer-overview-copy">
          <strong>{volunteerRoles.length + undatedVolunteerRoles.length} individual roles</strong>
          <p>Across {volunteerYears.length} years in IEEE and community leadership.</p>
        </div>
        <button
          type="button"
          className="button button-primary print-hide volunteer-cv-btn"
          onClick={() => window.print()}
        >
          <Download size={16} /> Download Volunteer CV (PDF)
        </button>
      </section>
      <section className="content-section volunteer-timeline-section">
        <SectionHeading eyebrow="IN REVERSE CHRONOLOGICAL ORDER" title="Roles by year" />
        <div className="filter-row" aria-label="Filter volunteer roles by organization and year">
          {filters.map((filter) => (
            <button
              className={`filter-button${activeFilter === filter ? ' active' : ''}`}
              type="button"
              key={filter}
              aria-pressed={activeFilter === filter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
          <span className="filter-divider" aria-hidden="true" />
          <button
            className={`filter-button${activeYear === 'All' ? ' active' : ''}`}
            type="button"
            aria-pressed={activeYear === 'All'}
            onClick={() => setActiveYear('All')}
          >
            All Years
          </button>
          {volunteerYears.map((year) => (
            <button
              className={`filter-button${activeYear === String(year) ? ' active' : ''}`}
              type="button"
              key={year}
              aria-pressed={activeYear === String(year)}
              onClick={() => setActiveYear(String(year))}
            >
              {year}
            </button>
          ))}
          <span className="filter-count">
            {totalVisible} {totalVisible === 1 ? 'role' : 'roles'}
          </span>
        </div>
        <div className="year-timeline">
          {rolesByYear.map(({ year, roles }) => {
            const isExpanded = expandedYears.has(year);
            return (
              <section className="year-group" key={year}>
                <button
                  className="year-heading"
                  type="button"
                  aria-expanded={isExpanded}
                  onClick={() => toggleYear(year)}
                >
                  <span className="year-dot" />
                  <span className="year-label">{year}</span>
                  <span className="year-role-count">{roles.length} {roles.length === 1 ? 'role' : 'roles'}</span>
                  <span className="year-toggle">{isExpanded ? 'Hide roles' : 'Show roles'}</span>
                </button>
                {isExpanded ? (
                  <div className="volunteer-role-grid">
                    {roles.map((role) => <VolunteerRoleCard role={role} key={role.id} />)}
                  </div>
                ) : null}
              </section>
            );
          })}
        </div>
        {filteredUndatedRoles.length > 0 ? (
          <section className="year-group undated-year-group" aria-labelledby="undated-roles">
            <div className="undated-year-heading" id="undated-roles">Undated roles</div>
            <div className="volunteer-role-grid">
              {filteredUndatedRoles.map((role) => <VolunteerRoleCard role={role} key={role.id} />)}
            </div>
          </section>
        ) : null}
      </section>
      <section className="content-section ieee-funding-section" id="ieee-funding">
        <SectionHeading
          eyebrow="FUNDING & TRAVEL SUPPORT"
          title="IEEE funding"
          description="Successful applications I led or contributed to. Amounts are the total grant to each project."
          titleAction={
            <>
              <button
                type="button"
                className="volunteer-share-button print-hide"
                onClick={copyFundingLink}
                aria-label="Copy link to IEEE funding section"
                title="Copy funding section link"
              >
                {fundingLinkStatus === 'Funding link copied.' ? <Check size={17} /> : <Link2 size={17} />}
              </button>
              <span className="volunteer-share-status funding-title-copy-status print-hide" aria-live="polite">
                {fundingLinkStatus}
              </span>
            </>
          }
        />
        <div className="ieee-funding-grid">
          <section className="ieee-funding-panel" aria-labelledby="project-funding-heading">
            <h3 id="project-funding-heading">Successful applications</h3>
            <div className="ieee-funding-table-wrap">
              <table className="ieee-funding-table">
                <thead>
                  <tr>
                    <th scope="col">Project</th>
                    <th scope="col">Funder</th>
                    <th scope="col">Year</th>
                    <th scope="col">Grant</th>
                  </tr>
                </thead>
                <tbody>
                  {ieeeFunding.map(({ project, funder, year, grant, url }) => (
                    <tr key={project}>
                      <th scope="row" data-label="Project">
                        <a href={url} target="_blank" rel="noreferrer">
                          {project}<ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </th>
                      <td data-label="Funder">{funder}</td>
                      <td data-label="Year">{year}</td>
                      <td data-label="Grant">{grant}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
          <section className="ieee-funding-panel" aria-labelledby="travel-grants-heading">
            <h3 id="travel-grants-heading">Travel grants received</h3>
            <div className="ieee-funding-table-wrap">
              <table className="ieee-funding-table">
                <thead>
                  <tr>
                    <th scope="col">Conference</th>
                    <th scope="col">Organization unit</th>
                    <th scope="col">Year</th>
                    <th scope="col">Amount</th>
                  </tr>
                </thead>
                <tbody>
                  {travelGrants.map(({ conference, organizationUnit, year, amount, url }) => (
                    <tr key={conference}>
                      <th scope="row" data-label="Conference">
                        <a href={url} target="_blank" rel="noreferrer">
                          {conference}<ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </th>
                      <td data-label="Organization unit">{organizationUnit}</td>
                      <td data-label="Year">{year}</td>
                      <td data-label="Amount">{amount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
