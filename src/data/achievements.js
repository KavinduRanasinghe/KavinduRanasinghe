import predictaLeaderboardImg from '../assets/achievements/predicta-leaderboard.jpg';
import predictaTeamImg from '../assets/achievements/predicta-team.jpg';
import techxAwards2025Img from '../assets/achievements/techx-awards-2025.jpg';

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
];
