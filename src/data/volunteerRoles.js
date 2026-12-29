import techxImg from '../assets/gallery/techx.jpg';
import techxOutreachLeadImg from '../assets/gallery/techx-outreach-lead.jpg';
import aicssycPlaqueImg from '../assets/gallery/aicssyc-plaque.jpg';
import aicssycPanelImg from '../assets/gallery/aicssyc-panel.jpg';
import aicssycDignitaryImg from '../assets/gallery/aicssyc-dignitary.jpg';
import r10CoLeadImg from '../assets/gallery/r10-co-lead.jpg';
import xtremeIgniteImg from '../assets/gallery/xtreme-ignite.jpg';
import wayaxtreme5AwarenessImg from '../assets/gallery/wayaxtreme-5-awareness.jpg';
import techfestWelcomeImg from '../assets/gallery/techfest-welcome.jpg';
import techfestPodiumImg from '../assets/gallery/techfest-podium.jpg';
import techfestToken1Img from '../assets/gallery/techfest-token-1.jpg';
import techfestToken2Img from '../assets/gallery/techfest-token-2.jpg';
import techfestTeamImg from '../assets/gallery/techfest-team.jpg';
import ieeeWebmasterImg from '../assets/gallery/ieee_webmaster.jpg';
import xtremeAmbassadorImg from '../assets/gallery/xtremeambassador.jpg';
import wayaxtremeImg from '../assets/gallery/wayaxtreme1_0.jpg';
import mlsaImg from '../assets/gallery/mlsa.jpg';
import sedsExcomImg from '../assets/gallery/seds_excom.jpg';
import stemupImg from '../assets/gallery/stemup.jpg';
import stemup1Img from '../assets/gallery/stemup1.jpg';

/**
 * Source: Kavindu Ranasinghe - IEEE Volunteering History.md
 * Every source-listed role is represented by its own timeline card.
 * Dates are shown as supplied by the source; no unverified end dates are inferred.
 */
export const volunteerRoles = [
  {
    id: 'ieee-yesist-region-lead-2027',
    year: 2027,
    role: 'Region Lead',
    organization: 'IEEE YESIST12',
    period: '2027',
    description: 'Leading regional coordination and outreach for IEEE YESIST12.',
  },
  {
    id: 'ieee-eab-trye-stem-grant-reviewer-2027',
    year: 2027,
    role: 'Member, EAB TryE STEM Grant Reviewers',
    organization: 'IEEE Educational Activities Board · TryEngineering',
    period: '2027',
    description: 'Reviewing STEM grant proposals as a member of the IEEE EAB TryEngineering STEM Grant Reviewers.',
  },
  {
    id: 'ieee-yp-green-legacy-global-region-lead-2026',
    year: 2026,
    role: 'Global Region Lead',
    organization: 'IEEE Young Professionals Green Legacy',
    period: '2026',
    description: 'Leading global outreach initiatives across all 10 IEEE Regions and supporting international collaboration around environmental sustainability.',
    highlights: ['Global outreach across all 10 IEEE Regions', 'Strengthening international collaboration on environmental sustainability'],
  },
  {
    id: 'ieee-embs-assistant-secretary-2026',
    year: 2026,
    role: 'Assistant Secretary',
    organization: 'IEEE EMBS Sri Lanka Section Chapter',
    period: '2026',
    description: 'Supporting chapter planning, reporting, funding coordination, and technical initiatives in biomedical engineering and healthcare technology.',
    highlights: ['Contributed to 2+ technical initiatives', 'Secured USD 200 in event rebates through event reporting and chapter support', 'Supported funding for two Student Branch Chapter events'],
  },
  {
    id: 'ieeextreme-20-region-10-co-lead-2026',
    year: 2026,
    role: 'Region 10 Co-Lead',
    organization: 'IEEEXtreme 20.0 · IEEE Region 10',
    period: '2026',
    link: 'https://lnkd.in/p/gKCMMuYs',
    images: [r10CoLeadImg, xtremeIgniteImg, wayaxtreme5AwarenessImg],
    description: 'Supporting regional coordination and competition outreach across IEEE Region 10.',
    highlights: ['Engaged 40+ IEEE Sections and coordinated outreach across 500+ Student Branches', 'Coordinated an 8+ member media team', 'Conducted 7+ awareness sessions within 30 days, reaching 550+ students', 'Built a Region 10 WhatsApp Q&A community to 350+ members', 'Supported Section Leads and Student Branch Ambassadors throughout the competition cycle'],
  },
  {
    id: 'ieee-cs-syp-techx-outreach-lead-2026',
    year: 2026,
    role: 'IEEE CS SYP TechX Outreach Lead',
    organization: 'IEEE Computer Society Student & Young Professionals',
    period: '2026',
    links: [
      { label: 'TechX Outreach Lead', url: 'https://lnkd.in/p/g3dSkZpx' },
      { label: 'AICSSYC 2026', url: 'https://lnkd.in/p/gMGBFtBT' },
    ],
    images: [techxOutreachLeadImg, aicssycPlaqueImg, aicssycPanelImg, aicssycDignitaryImg],
    description: 'Leading global outreach initiatives and helping communities organize TechX activities.',
    highlights: ['Engaged 90+ ambassadors across all 10 IEEE Regions', 'Supported 50+ TechX hosting proposals for Cycle 1', 'Supported global information sessions with 150+ and 135+ attendees across two cycles', 'Invited panelist at AICSSYC 2026 for a discussion on responsible AI prompting, reaching 300+ delegates'],
  },
  {
    id: 'ieee-slsac-technical-activities-vice-chair-2026',
    year: 2026,
    role: 'Technical Activities Vice Chair',
    organization: 'IEEE Sri Lanka Student Activities Committee',
    period: '2026',
    images: [techfestWelcomeImg, techfestToken1Img, techfestToken2Img, techfestTeamImg],
    description: 'Leading the organization of TechFest Sri Lanka 2026 and supporting national-level technical activities.',
    highlights: [
      'Leading the organization of TechFest Sri Lanka 2026, a national-level technology festival targeting 350+ attendees, featuring 15 speakers, and supported by a 15-member organizing committee',
      'Secured USD 5,000 for TechFest Sri Lanka 2026 from local and IEEE grants',
      'Refreshed the TechScribe initiative to focus on emerging technology news; the source reports 60% higher engagement than the previous year',
    ],
  },
  {
    id: 'ieee-sscs-arduino-contest-chair-sri-lanka-2026',
    year: 2026,
    role: 'Sri Lanka Chair',
    organization: 'IEEE Solid-State Circuits Society Arduino Contest',
    period: '2026',
    description: 'Coordinating national outreach and supporting ambassador engagement for the SSCS Arduino Contest.',
    highlights: ['Coordinated and supported 20+ ambassadors across Sri Lanka'],
  },
  {
    id: 'sdg-sprints-program-vice-chair-2025',
    year: 2025,
    role: 'Program Vice Chair',
    organization: 'SDG Sprints · IEEE SIGHT',
    period: '2025',
    link: 'https://sight.ieee.lk/initiatives/sdg-sprints-2025-workshop-1/',
    description: 'Supported the overall SDG Sprints project during the tenure.',
    highlights: ['Contributed to the overall project and its program activities'],
  },
  {
    id: 'ieee-mga-sac-industry-relations-2025',
    year: 2025,
    role: 'Industry Relations Subcommittee Member',
    organization: 'IEEE Member and Geographic Activities Student Activities Committee',
    period: '2025',
    description: 'Contributed to the design and development of the Industry Relations Platform, supporting stronger connections between IEEE student communities and industry stakeholders.',
    highlights: ['Identified and analyzed 10+ use cases', 'Supported stakeholder requirements analysis, research, and documentation'],
  },
  {
    id: 'ieeextreme-19-section-lead-2025',
    year: 2025,
    role: 'Section Lead',
    organization: 'IEEEXtreme 19.0 · IEEE Sri Lanka Section',
    period: '2025',
    description: 'Led the IEEE Sri Lanka Section effort for IEEEXtreme 19.0, coordinating universities, ambassadors, and community engagement.',
    highlights: ['Launched XtremeDiaries featuring all 23 IEEEXtreme Ambassadors across Sri Lanka', 'Contributed to 1,660+ participants and 42% participation among section student members', 'Collaborated with 23 universities across Sri Lanka', 'Grew the section Q&A group from zero to 700+ members', 'Helped Sri Lanka achieve the 3rd-highest IEEEXtreme 19.0 participant count globally'],
  },
  {
    id: 'ieee-slsac-membership-development-coordinator-2025',
    year: 2025,
    role: 'Membership Development Coordinator',
    organization: 'IEEE Sri Lanka Section Student Activities Committee',
    period: '2025',
    description: 'Contributed to planning membership-development initiatives and supporting engagement across the IEEE Sri Lanka Section.',
    highlights: ['Supported 15+ IEEE Day events in collaboration with SLSAC', 'Supported LeaderCon 2025 and engagement with 15+ IEEE Computer Society Student Branch Chapters', 'Helped identify chapter operational challenges, membership gaps, and development opportunities'],
  },
  {
    id: 'embs-axon-organizing-committee-2025',
    year: 2025,
    role: 'Organizing Committee Member',
    organization: 'EMBS AXON · IEEE EMBS Sri Lanka Section Chapter',
    period: '2025',
    description: 'Contributed to the Publicity and Visibility Committee and supported delivery of the EMBS AXON 2025 bootcamp.',
    highlights: ['Helped increase event outreach by 60% and reach 150+ registrations', 'Stepped in to moderate the three-day bootcamp, ensuring continuity of the program'],
  },
  {
    id: 'embs-pv-content-manager-2025',
    year: 2025,
    role: 'Content Manager',
    organization: 'IEEE EMBS Sri Lanka Section Chapter · Publicity & Visibility Subcommittee',
    period: '2025',
    description: 'Coordinated content planning and social media communications for chapter initiatives and events.',
    highlights: ['Maintained the marketing and content-planning tracker', 'Coordinated content with writers and graphic designers', 'Managed communications across Facebook, Instagram, LinkedIn, and WhatsApp Channels'],
  },
  {
    id: 'ieee-cs-sbc-wusl-founding-chair-2025',
    year: 2025,
    role: 'Founding Chair',
    organization: 'IEEE Computer Society Student Branch Chapter · Wayamba University of Sri Lanka',
    period: '2025',
    description: 'Helped establish the first IEEE Computer Society Student Branch Chapter at Wayamba University of Sri Lanka.',
    highlights: ['Organized 10+ technical events, workshops, and knowledge-sharing sessions', 'Established 4+ recurring initiatives', 'Grew Computer Society membership from 7 to 40+ members', 'Helped the chapter become a finalist for the 2025 Best Emerging Chapter Award'],
  },
  {
    id: 'ieee-education-week-ambassador-2025',
    year: 2025,
    role: 'Education Week Ambassador',
    organization: 'IEEE Sri Lanka',
    period: 'May 2025',
    description: 'Promoted IEEE Education Week resources, professional development opportunities, and membership benefits.',
    highlights: ['Encouraged 25+ people to attend IEEE Education Week 2025 activities'],
  },
  {
    id: 'ieee-sb-wusl-webmaster-2024',
    year: 2024,
    role: 'Webmaster',
    organization: 'IEEE Student Branch · Wayamba University of Sri Lanka',
    period: '2024',
    image: ieeeWebmasterImg,
    description: 'Managed the Student Branch online presence and digital communications.',
    highlights: ['Maintained social media channels', 'Created event pages, blog posts, and promotional materials'],
  },
  {
    id: 'ypsl-letstalk-program-team-2024',
    year: 2024,
    role: 'Adhoc Program Team Member',
    organization: 'YPSL Let’sTalk',
    period: '2024',
    description: 'Contributed to planning and delivering volunteer training activities through the YPSL Let’sTalk program.',
    highlights: ['Supported 6+ volunteer training sessions focused on personal development and professional growth'],
  },
  {
    id: 'ypsl-career-compass-event-coordinator-2024',
    year: 2024,
    role: 'Event Coordinator',
    organization: 'YPSL Career Compass',
    period: '2024',
    description: 'Coordinated the IEEE Young Professionals Sri Lanka Career Compass event in collaboration with an IEEE Student Branch.',
    highlights: ['Engaged 55+ school students preparing for Advanced Level examinations', 'Supported students in exploring university pathways and higher-education options'],
  },
  {
    id: 'ieeextreme-18-student-branch-ambassador-2024',
    year: 2024,
    role: 'Student Branch Ambassador',
    organization: 'IEEEXtreme 18.0 · IEEE Student Branch WUSL',
    period: '2024',
    image: xtremeAmbassadorImg,
    description: 'Served as the liaison between IEEEXtreme Global Program Leads and IEEE SB WUSL, supporting competition promotion, communication, and student engagement.',
    highlights: ['Achieved 100% participation among IEEE SB WUSL membership holders', 'Contributed to growing branch membership from 10+ to 60+', 'Led WayaXtreme 3.0, a 12-hour coding competition with 120+ teams and 300+ participants', 'Collaborated with four IEEE Student Branches across Sri Lanka, Kerala, and Colombia-Caribbean', 'Chaired Sri Lanka’s first IEEEXtreme awareness session hosted by global program leads'],
  },
  // Additional roles retained from the existing portfolio content.
  {
    id: 'ieeextreme-awareness-session-event-chair-2024',
    year: 2024,
    role: 'Awareness Session Event Chair',
    organization: 'IEEEXtreme · IEEE Sri Lanka Section',
    period: '2024',
    description: 'Chaired the first Sri Lankan IEEEXtreme awareness session hosted by the global program leads, coordinating outreach and event delivery.',
    highlights: ['Coordinated the national awareness session and supported student participation'],
  },
  {
    id: 'wayaxtreme-3-event-chair-2024',
    year: 2024,
    role: 'Event Chair',
    organization: 'WayaXtreme 3.0 · IEEE Student Branch WUSL',
    period: '2024',
    image: wayaxtremeImg,
    description: 'Led the organizing effort for a 12-hour coding competition at the student branch.',
    highlights: ['Engaged 120+ teams and 300+ participants', 'Collaborated with four IEEE Student Branches across three Sections'],
  },
  {
    id: 'microsoft-student-ambassador-2024',
    year: 2024,
    role: 'Microsoft Student Ambassador',
    organization: 'Microsoft',
    period: 'August 2024 – Present',
    image: mlsaImg,
    description: 'Promotes Azure, GitHub, and Visual Studio through student engagement, events, and learning initiatives.',
    highlights: ['Supports technology learning and community engagement around Microsoft tools'],
    link: 'https://mvp.microsoft.com/studentambassadors/certificate/7d6f5da2-ac9c-40f9-b47a-d7658099c9d6',
  },
  {
    id: 'mlsa-content-planning-team-2024',
    year: 2024,
    role: 'Content Planning Team Member',
    organization: 'Microsoft Learn Student Ambassadors Events',
    period: '2024',
    description: 'Supported content planning for student ambassador events, including session materials and promotional content.',
  },
  {
    id: 'taprobane-v4-rnd-2024',
    year: 2024,
    role: 'R&D Team Member',
    organization: 'Taprobane V4',
    period: '2024',
    description: 'Contributed to research and development activities for the Taprobane V4 initiative.',
  },
  {
    id: 'seds-wayamba-webmaster-2024',
    year: 2024,
    role: 'Webmaster',
    organization: 'SEDS Wayamba',
    period: '2024 – Present',
    image: sedsExcomImg,
    description: 'Maintains the SEDS Wayamba website and supports the digital presence of the student organization.',
  },
  {
    id: 'stemup-community-lead-2024-2025',
    year: 2024,
    role: 'Community Lead · North Western Province',
    organization: 'STEMUP Educational Foundation',
    period: 'August 2024 – August 2025',
    image: stemupImg,
    description: 'Coordinated regional volunteer activities and supported STEM education outreach across the North Western Province.',
  },
  {
    id: 'stemup-community-lead-2023-present',
    year: 2023,
    role: 'Community Lead · North Western Province',
    organization: 'STEMUP Educational Foundation',
    period: 'November 2023 – Present',
    image: stemup1Img,
    description: 'Supports STEM learning initiatives and student sessions in coding, MicroBits, Python, and Arduino.',
  },
  {
    id: 'stemup-volunteer-2023-2024',
    year: 2023,
    role: 'Volunteer',
    organization: 'STEMUP Educational Foundation',
    period: 'November 2023 – August 2024',
    description: 'Contributed to student-facing STEM education sessions and learning activities.',
  },
  {
    id: 'coderally-editorial-2023',
    year: 2023,
    role: 'Editorial Team Member',
    organization: 'CodeRally 4.0 · IEEE Computer Society Chapter at IIT',
    period: '2023',
    description: 'Contributed to the editorial team for CodeRally 4.0.',
  },
  {
    id: 'mlsc-founding-chair-undated',
    year: null,
    role: 'Founding Chair',
    organization: 'Microsoft Learn Student Community · WUSL',
    period: 'Dates to confirm',
    description: 'Established the student community and supported learning activities around Microsoft technologies.',
  },
];

export const volunteerYears = [...new Set(volunteerRoles.map((role) => role.year).filter((year) => Number.isInteger(year)))].sort((a, b) => b - a);
export const undatedVolunteerRoles = volunteerRoles.filter((role) => !Number.isInteger(role.year));

export const volunteerRolesByYear = volunteerYears.reduce((groups, year) => {
  groups[year] = volunteerRoles.filter((role) => role.year === year);
  return groups;
}, {});
