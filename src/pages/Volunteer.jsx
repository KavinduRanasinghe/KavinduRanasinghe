import { useEffect, useMemo, useState } from 'react';
import { Download, Users } from 'lucide-react';
import PageIntro from '../components/PageIntro';
import SectionHeading from '../components/SectionHeading';
import VolunteerRoleCard from '../components/VolunteerRoleCard';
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
  const [activeFilter, setActiveFilter] = useState('All');
  const [activeYear, setActiveYear] = useState('All');
  const [expandedYears, setExpandedYears] = useState(() => new Set(volunteerYears));

  useEffect(() => {
    const roleId = decodeURIComponent(window.location.hash.slice(1));
    if (!roleId) return undefined;

    const frame = window.requestAnimationFrame(() => {
      document.getElementById(roleId)?.scrollIntoView({ block: 'start' });
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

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
        <p className="content-note">Role titles, years, and contribution details are based on the supplied IEEE volunteering history and existing portfolio content. Confirm undated and overlapping entries before publication.</p>
      </section>
    </>
  );
}
