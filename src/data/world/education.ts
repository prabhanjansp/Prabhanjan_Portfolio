import type { EducationContent } from '@/types';

export const EDUCATION_CONTENT: EducationContent = {
  degrees: [
    {
      id: 'deg-mca',
      degree: 'Master of Computer Applications',
      institution: 'Bangalore Institute of Technology',
      graduationYear: '2019 - 2022',
      location: 'Bangalore, India',
      highlights: [
        'Computer Networks',
        'JAVA & J2EE',
        'Android Development',
        'Software Testing',
        'Python Programming',
      ],
    },
    {
      id: 'deg-bca',
      degree: 'Bachelor of Computer Applications',
      institution: 'The National Degree College Basavangudi',
      graduationYear: '2015 - 2018',
      location: 'Bangalore, India',
      highlights: [
        'Data Structures',
        'Computer Architecture',
        'Operating Systems',
        'Database Systems',
        '.NET Framework',
      ],
    },
  ],
  certifications: [
    {
      name: 'Claude Code in Action',
      issuer: 'Skilljar - Anthropic',
      year: 'March 2026',
      description: 'Complete usage of Claude Code.',
      credentialId: '6ykky6kp5d3u',
      credentialUrl: 'https://verify.skilljar.com/c/6ykky6kp5d3u',
    },
    {
      name: 'Vibe Coding 101 with Replit',
      issuer: 'Replit',
      year: 'May 2025',
      description: 'AI-assisted full-stack prototyping and workflows.',
      credentialId: '636bb5d8-28a3-4c0e-a504-468eb6943d09',
      credentialUrl:
        'https://learn.deeplearning.ai/accomplishments/636bb5d8-28a3-4c0e-a504-468eb6943d09',
    },
    {
      name: 'ChatGPT Prompt Engineering for Developers',
      issuer: 'OpenAI',
      year: 'January 2025',
      description:
        'Effective prompt engineering for coding assistance, debugging, and automation.',
      credentialId: '486684ea-1f1d-4f12-a7e7-17b8b0c889c2',
      credentialUrl:
        'https://learn.deeplearning.ai/accomplishments/486684ea-1f1d-4f12-a7e7-17b8b0c889c2',
    },
    {
      name: 'Responsive Web Design',
      issuer: 'FreeCodeCamp',
      year: 'June 2023',
      expires: 'June 2026',
      description: 'Demonstrated ability to design and deploy responsive web layouts.',
      credentialId: 'fcc24458e28-0971-43c7-9539-72fac3b89ea3',
      credentialUrl:
        'https://www.freecodecamp.org/certification/fcc24458e28-0971-43c7-9539-72fac3b89ea3/responsive-web-design',
    },
    {
      name: 'Learning Redux Toolkit',
      issuer: 'LinkedIn Learning',
      year: 'June 2023',
      expires: 'June 2026',
      description: 'Modern Redux state management patterns with RTK.',
      credentialId:
        '49316525360c4043839f3abb0e25c36a25d2e066a7175979e25bca0ad25d66b7',
      credentialUrl:
        'https://www.linkedin.com/learning/certificates/49316525360c4043839f3abb0e25c36a25d2e066a7175979e25bca0ad25d66b7',
    },
    {
      name: 'React.js Essential Training',
      issuer: 'LinkedIn Learning',
      year: 'March 2023',
      description: 'Certified in React fundamentals and component architecture.',
      credentialId:
        '700cef2f2de60f3174517be871d63bda851882b9b42657777c29069c40871bda',
      credentialUrl:
        'https://www.linkedin.com/learning/certificates/700cef2f2de60f3174517be871d63bda851882b9b42657777c29069c40871bda',
    },
  ],
  learningJourney: [
    'Every project teaches something new — combining strong computer science fundamentals from MCA/BCA with modern frontend architecture, automated testing, and AI-assisted development workflows.',
  ],
};
