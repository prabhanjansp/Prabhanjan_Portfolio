import { useRef, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { DEVELOPER_PROFILE } from '@/data/world';
import {
  contactSchema,
  type ContactFormValues,
} from '@/schemas/contactSchema';
import { submitContactMessage } from '@/services/contactService';
import { usePortfolioStore } from '@/store/usePortfolioStore';
import { isFirebaseConfigured } from '@/utils/env';
import { soundEffects } from '@/utils/sound';

function LinkedInIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
    </svg>
  );
}

function GitHubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z" />
    </svg>
  );
}

export function ContactPanel() {
  const mode = usePortfolioStore((state) => state.mode);
  const firebaseReady = isFirebaseConfigured();

  const formOpenedAtRef = useRef<number>(Date.now());
  const [submitState, setSubmitState] = useState<
    | { status: 'idle' }
    | { status: 'success'; submissionId?: string }
    | { status: 'error'; message: string }
  >({ status: 'idle' });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      message: '',
      website: '',
    },
  });

  const onSubmit = async (values: ContactFormValues) => {
    soundEffects.click();
    setSubmitState({ status: 'idle' });

    const result = await submitContactMessage({
      values,
      formOpenedAt: formOpenedAtRef.current,
      sourceMode: mode,
    });

    if (result.ok) {
      setSubmitState({ status: 'success', submissionId: result.submissionId });
      reset();
      formOpenedAtRef.current = Date.now();
    } else {
      setSubmitState({
        status: 'error',
        message: result.errorMessage ?? 'Failed to send message.',
      });
    }
  };

  return (
    <div className="space-y-5">
      {/* Direct Social & Email Channels */}
      <div className="grid gap-3 sm:grid-cols-3">
        <a
          href={DEVELOPER_PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer noopener"
          onClick={() => soundEffects.click()}
          className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/75 p-3.5 transition hover:border-orange-500/60 hover:bg-zinc-900"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-400">
            <LinkedInIcon />
          </span>
          <div className="min-w-0">
            <div className="font-mono text-xs font-semibold text-white">LinkedIn</div>
            <div className="flex items-center gap-1 truncate text-[11px] text-zinc-400">
              <span>Profile</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </div>
          </div>
        </a>

        <a
          href={DEVELOPER_PROFILE.githubUrl}
          target="_blank"
          rel="noreferrer noopener"
          onClick={() => soundEffects.click()}
          className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/75 p-3.5 transition hover:border-orange-500/60 hover:bg-zinc-900"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500/15 text-orange-400">
            <GitHubIcon />
          </span>
          <div className="min-w-0">
            <div className="font-mono text-xs font-semibold text-white">GitHub</div>
            <div className="flex items-center gap-1 truncate text-[11px] text-zinc-400">
              <span>prabhanjansp</span>
              <ExternalLink className="h-3 w-3 shrink-0" />
            </div>
          </div>
        </a>

        <a
          href={`mailto:${DEVELOPER_PROFILE.email}`}
          onClick={() => soundEffects.click()}
          className="flex items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-950/75 p-3.5 transition hover:border-orange-500/60 hover:bg-zinc-900"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-500/15 text-rose-400">
            <Mail className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="font-mono text-xs font-semibold text-white">Email</div>
            <div className="truncate font-mono text-[11px] text-zinc-400">
              {DEVELOPER_PROFILE.email}
            </div>
          </div>
        </a>
      </div>

      {/* Contact Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-950/80 p-4 sm:p-5"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-orange-400 sm:text-sm">
            Send a Message
          </h3>
          <span
            className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-semibold ${
              firebaseReady
                ? 'bg-emerald-500/15 text-emerald-300'
                : 'bg-amber-500/15 text-amber-300'
            }`}
          >
            {firebaseReady ? 'Firebase Connected' : 'Awaiting .env Firebase Config'}
          </span>
        </div>

        {/* Hidden honeypot input for bot spam filtering */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="world-contact-website">Website</label>
          <input
            id="world-contact-website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            {...register('website')}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="world-contact-name"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-300"
            >
              Name *
            </label>
            <input
              id="world-contact-name"
              type="text"
              disabled={isSubmitting}
              placeholder="Your name"
              {...register('name')}
              className="mt-1.5 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none disabled:opacity-60"
            />
            {errors.name && (
              <p role="alert" className="mt-1 font-mono text-xs text-rose-400">
                {errors.name.message}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="world-contact-email"
              className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-300"
            >
              Email *
            </label>
            <input
              id="world-contact-email"
              type="email"
              disabled={isSubmitting}
              placeholder="your@email.com"
              {...register('email')}
              className="mt-1.5 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none disabled:opacity-60"
            />
            {errors.email && (
              <p role="alert" className="mt-1 font-mono text-xs text-rose-400">
                {errors.email.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="world-contact-subject"
            className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-300"
          >
            Subject *
          </label>
          <input
            id="world-contact-subject"
            type="text"
            disabled={isSubmitting}
            placeholder="What's this about?"
            {...register('subject')}
            className="mt-1.5 w-full rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none disabled:opacity-60"
          />
          {errors.subject && (
            <p role="alert" className="mt-1 font-mono text-xs text-rose-400">
              {errors.subject.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="world-contact-message"
            className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-zinc-300"
          >
            Message *
          </label>
          <textarea
            id="world-contact-message"
            rows={4}
            disabled={isSubmitting}
            placeholder="Tell me about your project..."
            {...register('message')}
            className="mt-1.5 w-full resize-y rounded-xl border border-zinc-700 bg-zinc-900 px-3.5 py-2.5 font-mono text-sm text-white placeholder:text-zinc-500 focus:border-orange-500 focus:outline-none disabled:opacity-60"
          />
          {errors.message && (
            <p role="alert" className="mt-1 font-mono text-xs text-rose-400">
              {errors.message.message}
            </p>
          )}
        </div>

        {submitState.status === 'success' && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 font-mono text-xs text-emerald-200"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
            <div>
              <p className="font-semibold">Message sent successfully!</p>
              <p className="mt-0.5 text-emerald-300/80">
                I&apos;ll get back to you within 24 hours
                {submitState.submissionId && submitState.submissionId !== 'filtered'
                  ? ` (Ref: ${submitState.submissionId})`
                  : ''}
                .
              </p>
            </div>
          </div>
        )}

        {submitState.status === 'error' && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 font-mono text-xs text-rose-200"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
            <div>
              <p className="font-semibold">Unable to send message</p>
              <p className="mt-0.5 text-rose-200/85">{submitState.message}</p>
            </div>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <p className="font-mono text-[11px] text-zinc-400">
            Usually responds within 24 hours
          </p>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-orange-500 to-rose-500 px-5 py-2.5 font-mono text-xs font-semibold text-white shadow-lg shadow-orange-500/20 transition hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-3.5 w-3.5" />
                Send Message
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
