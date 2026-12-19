import resume from '@/assets/Prabhanjan_CV.pdf';
import { aboutData } from '@/data/AboutData';
import { educationData } from '@/data/EducationData';
import type {
  CommandOutputData,
  FormattedEducationEntry,
  TerminalAccent,
  TerminalSectionItem,
  TerminalSkillLevel,
} from '@/types';

const SKILLS: TerminalSkillLevel[] = [
  { name: 'React', level: 95 },
  { name: 'JavaScript', level: 92 },
  { name: 'TypeScript', level: 82 },
  { name: 'Next.js', level: 80 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'Framer Motion', level: 78 },
  { name: 'Node.js', level: 70 },
  { name: 'Firebase', level: 75 },
];

const SECTIONS: TerminalSectionItem[] = [
  { name: 'about/', accent: 'orange', icon: '📘' },
  { name: 'projects/', accent: 'rose', icon: '📁' },
  { name: 'skills/', accent: 'amber', icon: '🛠' },
  { name: 'experience/', accent: 'sky', icon: '💼' },
  { name: 'education/', accent: 'violet', icon: '🎓' },
  { name: 'contact/', accent: 'emerald', icon: '✉' },
  { name: 'resume.pdf', accent: 'zinc', icon: '📄' },
];

const NAV_COMMANDS = ['home', 'projects', 'skills', 'contact', 'education'];
const CAT_COMMANDS = [
  'cat about',
  'cat skills',
  'cat experience',
  'cat education',
];

const ACCENT_MAP: Record<TerminalAccent, string> = {
  orange: 'text-orange-400 bg-orange-500/10',
  rose: 'text-rose-400 bg-rose-500/10',
  amber: 'text-amber-400 bg-amber-500/10',
  sky: 'text-sky-400 bg-sky-500/10',
  violet: 'text-violet-400 bg-violet-500/10',
  emerald: 'text-emerald-400 bg-emerald-500/10',
  zinc: 'text-zinc-400 bg-zinc-500/10',
};

export const executeCommand = (cmd: string): CommandOutputData => {
  const command = cmd.toLowerCase().trim();
  if (!command) {
    return { type: 'error', content: 'Please enter a command' };
  }

  switch (command) {
    case 'whoami':
      return {
        type: 'info',
        title: 'user',
        content: 'Prabhanjan Puranik — Frontend Developer (React)',
      };
    case 'ls':
      return {
        type: 'list',
        title: 'sections',
        items: SECTIONS.map((s) => ({
          ...s,
          className: ACCENT_MAP[s.accent],
        })),
      };
    case 'cat about':
      return {
        type: 'bio',
        title: 'about.md',
        content:
          aboutData.bio ||
          'Passionate Frontend Developer specializing in React, JavaScript, Next.js, and modern UI development.',
      };
    case 'cat skills':
      return { type: 'skills', title: 'skills', items: SKILLS };
    case 'cat experience':
      return {
        type: 'experience',
        title: 'experience.log',
        content: '2.5+ Years as Frontend Developer · Bangalore, India',
      };
    case 'cat education': {
      const formattedEducation: FormattedEducationEntry[] = educationData.map(
        (edu, index) => ({
          ...edu,
          id: index,
          duration:
            edu.duration ||
            `${edu.startYear ?? ''} - ${edu.endYear ?? ''}`.trim(),
          displayIndex: index + 1,
        }),
      );

      return {
        type: 'education',
        title: 'education.md',
        content: formattedEducation,
        data: educationData,
      };
    }
    case 'pwd':
      return {
        type: 'info',
        title: 'path',
        content: '/home/prabhanjan/portfolio',
      };
    case 'date':
      return { type: 'date', title: 'system clock' };
    case 'help':
      return {
        type: 'help',
        title: 'help',
        groups: [
          {
            label: 'core',
            items: [
              'help',
              'whoami',
              'ls',
              'pwd',
              'date',
              'clear',
              'exit',
            ],
          },
          { label: 'content', items: CAT_COMMANDS },
          { label: 'navigation', items: NAV_COMMANDS },
          { label: 'download', items: ['download cv'] },
        ],
      };
    case 'download cv':
    case 'download-cv':
    case 'dl cv':
      return {
        type: 'download',
        title: 'cv',
        content: 'Initializing download — Prabhanjan_Puranik_CV.pdf',
        action: 'download_cv',
      };
    case 'exit':
      return {
        type: 'exit',
        title: 'session',
        content: '👋 Session terminated. Refresh to start new session.',
      };
    case 'home':
    case 'projects':
    case 'skills':
    case 'contact':
    case 'education':
      return {
        type: 'navigation',
        title: command,
        content: `Navigating to ${command} section...`,
        section: command,
      };
    default:
      return {
        type: 'error',
        title: '404',
        content: `Command not found: ${cmd}. Type 'help' for available commands.`,
      };
  }
};

export const downloadCV = (): boolean => {
  try {
    const link = document.createElement('a');
    link.href = resume;
    link.download = 'Prabhanjan_Puranik_CV.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    return true;
  } catch (error) {
    console.error('Error downloading CV:', error);
    return false;
  }
};
