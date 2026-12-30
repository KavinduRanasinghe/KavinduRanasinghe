import predictaLeaderboardImg from '../assets/achievements/predicta-leaderboard.jpg';
import predictaTeamImg from '../assets/achievements/predicta-team.jpg';
import techxAwards2025Img from '../assets/achievements/techx-awards-2025.jpg';
import wayaxtremeWinnerImg from '../assets/gallery/wayaxtreme1_0.jpg';

export const achievements = [
  {
    id: 'techx-awards-2025',
    year: '2025',
    title: 'Outstanding Volunteer · IEEE CS SYP TechX Awards 2025',
    context: 'IEEE Computer Society Student & Young Professionals',
    description:
      'Your dedication, hard work, and commitment have earned you recognition as an Outstanding Volunteer at IEEE CS SYP TechX 2025.',
    link: 'https://lnkd.in/p/gpfhu9HV',
    images: [techxAwards2025Img],
  },
  {
    id: 'predicta-datathon-2024',
    year: '2024',
    title: '2nd Runners Up · Predicta Datathon (Team Data Dragons)',
    context: 'IEEE Student Branch · University of Peradeniya',
    description: 'Recognized as second runners-up (Rank 03) in the Predicta v1.0 Datathon.',
    link: 'https://ieee.soc.pdn.ac.lk/events/predicta#h.8qvoeey5ijtl',
    images: [predictaLeaderboardImg, predictaTeamImg],
  },
  {
    id: 'postman-api-skills-badge',
    year: '2023',
    title: 'Postman API Skills Badge',
    context: 'Postman',
    issued: 'July 11, 2023',
    description:
      'Awarded for demonstrating proficiency with APIs and Postman by completing foundational Postman tasks and passing all tests with a submitted Postman Collection.',
    verificationLink: 'https://api.badgr.io/public/assertions/vHq5dQitSrG24BbvPiOQXA',
    badgeImage: 'https://api.badgr.io/public/assertions/vHq5dQitSrG24BbvPiOQXA/image',
  },
  {
    id: 'wayaxtreme-1-first-place',
    title: '1st Place · WayaXtreme 1.0',
    context: 'WayaXtreme 1.0',
    description: 'Earned first place in the WayaXtreme 1.0 coding competition.',
    images: [wayaxtremeWinnerImg],
  },
];
