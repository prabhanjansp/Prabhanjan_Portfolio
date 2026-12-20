import { certificationsData, educationData } from '@/data/EducationData';
import type {
  CertificationItem,
  ClassicCertificationItem,
  ClassicEducationItem,
  EducationContent,
  EducationEntry,
} from '@/types';

const CERT_DESCRIPTION_OVERRIDES: Record<string, string> = {
  '6ykky6kp5d3u': 'Complete usage of Claude Code.',
  d6133c9552d65540d97c581e83360345:
    'Complete introduction and practical usage of the Model Context Protocol (MCP).',
  '636bb5d8-28a3-4c0e-a504-468eb6943d09':
    'AI-assisted full-stack prototyping and workflows.',
  '486684ea-1f1d-4f12-a7e7-17b8b0c889c2':
    'Effective prompt engineering for coding assistance, debugging, and automation.',
  '49316525360c4043839f3abb0e25c36a25d2e066a7175979e25bca0ad25d66b7':
    'Modern Redux state management patterns with Redux Toolkit.',
  '700cef2f2de60f3174517be871d63bda851882b9b42657777c29069c40871bda':
    'Certified in React fundamentals and component architecture.',
};

function toWorldDegree(item: ClassicEducationItem, index: number): EducationEntry {
  const graduationYear =
    item.duration || `${item.startYear ?? ''} - ${item.endYear ?? ''}`.trim();

  return {
    id: `deg-${index + 1}`,
    degree: item.degree,
    institution: item.institution,
    graduationYear,
    location: item.location,
    highlights: item.courses ?? [],
  };
}

function toWorldCertification(cert: ClassicCertificationItem): CertificationItem {
  const overrideDescription = cert.credentialId
    ? CERT_DESCRIPTION_OVERRIDES[cert.credentialId]
    : undefined;

  return {
    name: cert.name,
    issuer: cert.issuer,
    year: cert.date,
    expires: cert.expires,
    description: overrideDescription ?? cert.description.trim(),
    credentialId: cert.credentialId,
    credentialUrl: cert.link,
  };
}

/**
 * 3D University Hall content synced directly from `EducationData.ts`
 * so degree and certification updates appear automatically in both views.
 */
export const EDUCATION_CONTENT: EducationContent = {
  degrees: educationData.map(toWorldDegree),
  certifications: certificationsData.map(toWorldCertification),
  learningJourney: [
    'Every project teaches something new — combining strong computer science fundamentals from MCA/BCA with modern frontend architecture, automated testing, and AI-assisted development workflows.',
  ],
};
