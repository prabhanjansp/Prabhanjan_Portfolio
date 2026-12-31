import { Timestamp, addDoc, collection } from 'firebase/firestore';
import type { ContactFormValues } from '@/schemas/contactSchema';
import { getFirestoreDb } from '@/services/firebase';
import type { ContactSubmissionResult, ExperienceMode } from '@/types';
import { isFirebaseConfigured } from '@/utils/env';

const COOLDOWN_MS = 45_000;
const MIN_FORM_FILL_MS = 1_800;
const COOLDOWN_STORAGE_KEY = 'portfolio_last_contact_submit_at';

function getLastSubmitTimestamp(): number {
  if (typeof window === 'undefined') return 0;
  try {
    const raw = window.sessionStorage.getItem(COOLDOWN_STORAGE_KEY);
    return raw ? Number(raw) || 0 : 0;
  } catch {
    return 0;
  }
}

function recordSubmitTimestamp(now: number): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(COOLDOWN_STORAGE_KEY, String(now));
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
}

export interface SubmitContactParams {
  values: ContactFormValues;
  formOpenedAt: number;
  sourceMode: ExperienceMode;
}

export async function submitContactMessage({
  values,
  formOpenedAt,
}: SubmitContactParams): Promise<ContactSubmissionResult> {
  // 1. Honeypot spam trap: silently succeed without touching Firestore
  if (values.website && values.website.trim().length > 0) {
    return { ok: true, submissionId: 'filtered' };
  }

  // 2. Minimum human interaction time check
  const now = Date.now();
  if (now - formOpenedAt < MIN_FORM_FILL_MS) {
    return {
      ok: false,
      errorMessage: 'Please take a moment to review your message before sending.',
    };
  }

  // 3. Session rate-limit cooldown
  const lastSent = getLastSubmitTimestamp();
  const remainingMs = COOLDOWN_MS - (now - lastSent);
  if (lastSent > 0 && remainingMs > 0) {
    const seconds = Math.ceil(remainingMs / 1000);
    return {
      ok: false,
      errorMessage: `Please wait ${seconds}s before sending another message.`,
    };
  }

  // 4. Verify Firebase public configuration exists
  if (!isFirebaseConfigured()) {
    return {
      ok: false,
      errorMessage:
        'Firebase environment variables (.env) are not configured yet. Please use the direct email link above or configure VITE_FIREBASE_* keys.',
    };
  }

  const db = getFirestoreDb();
  if (!db) {
    return {
      ok: false,
      errorMessage: 'Unable to initialize Firestore client.',
    };
  }

  try {
    const docRef = await addDoc(collection(db, 'contactSubmissions'), {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      submittedAt: Timestamp.now(),
      read: false,
    });

    recordSubmitTimestamp(now);
    return {
      ok: true,
      submissionId: docRef.id,
    };
  } catch (err) {
    const rawMsg = err instanceof Error ? err.message : 'Submission failed.';
    const friendlyMsg = rawMsg.includes('permission-denied')
      ? 'Submission was rejected by server validation rules. Please check your inputs.'
      : 'Could not send message right now. Please check your connection or use direct email.';

    return {
      ok: false,
      errorMessage: friendlyMsg,
    };
  }
}
