export type ExperienceMode = '2d' | '3d';

export type DeviceClass = 'desktop' | 'tablet' | 'mobile';

export interface ContactSubmissionResult {
  ok: boolean;
  submissionId?: string;
  errorMessage?: string;
}
