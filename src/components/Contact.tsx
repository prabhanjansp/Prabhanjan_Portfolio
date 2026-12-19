import {
  useMemo,
  useState,
  type ChangeEvent,
  type FocusEvent,
  type FormEvent,
  type ReactNode,
} from 'react';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import { motion } from 'framer-motion';
import {
  FaArrowRight,
  FaCheck,
  FaCheckCircle,
  FaComment,
  FaEnvelope,
  FaExclamationCircle,
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaMapMarkerAlt,
  FaSpinner,
  FaTimes,
} from 'react-icons/fa';
import { getFirestoreDb } from '@/services/firebase';
import GridBackground from './GridBackground';

interface ContactFormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactFieldKey = keyof ContactFormFields;
type SubmitStatus = '' | 'sending' | 'success' | 'error';

interface ContactInfoItem {
  icon: ReactNode;
  label: string;
  value: string;
  href: string;
}

interface SocialLinkItem {
  icon: ReactNode;
  href: string;
  label: string;
}

const VALIDATION_RULES: Record<ContactFieldKey, (value: string) => string | null> =
  {
    name: (value) => {
      if (!value.trim()) return 'Name is required';
      if (value.length < 2) return 'Too short';
      return null;
    },
    email: (value) => {
      if (!value) return 'Email is required';
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) return 'Invalid email';
      return null;
    },
    subject: (value) => {
      if (!value.trim()) return 'Subject is required';
      if (value.length < 3) return 'Too short';
      return null;
    },
    message: (value) => {
      if (!value.trim()) return 'Message is required';
      if (value.length < 10) return 'Min 10 characters';
      return null;
    },
  };

const FIELD_KEYS: ContactFieldKey[] = ['name', 'email', 'subject', 'message'];

export interface ContactProps {
  darkMode: boolean;
  id: string;
}

const Contact = ({ darkMode, id }: ContactProps) => {
  const [formData, setFormData] = useState<ContactFormFields>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [errors, setErrors] = useState<Partial<Record<ContactFieldKey, string | null>>>(
    {},
  );
  const [touched, setTouched] = useState<Partial<Record<ContactFieldKey, boolean>>>(
    {},
  );
  const [status, setStatus] = useState<SubmitStatus>('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateField = (name: ContactFieldKey, value: string) => {
    const error = VALIDATION_RULES[name](value);
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const name = e.target.name as ContactFieldKey;
    const { value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) validateField(name, value);
  };

  const handleBlur = (
    e: FocusEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const name = e.target.name as ContactFieldKey;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, formData[name]);
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const allTouched: Partial<Record<ContactFieldKey, boolean>> = {};
    FIELD_KEYS.forEach((key) => {
      allTouched[key] = true;
    });
    setTouched(allTouched);

    const isValid = FIELD_KEYS.every((key) => {
      const error = VALIDATION_RULES[key](formData[key]);
      if (error) setErrors((prev) => ({ ...prev, [key]: error }));
      return !error;
    });

    if (!isValid) return;

    const db = getFirestoreDb();
    if (!db) {
      setStatus('error');
      window.setTimeout(() => {
        setStatus('');
        setIsSubmitting(false);
      }, 3000);
      return;
    }

    setStatus('sending');
    setIsSubmitting(true);

    try {
      await addDoc(collection(db, 'contactSubmissions'), {
        ...formData,
        submittedAt: Timestamp.now(),
        read: false,
      });
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setErrors({});
      setTouched({});
      window.setTimeout(() => {
        setStatus('');
        setIsSubmitting(false);
      }, 4000);
    } catch {
      setStatus('error');
      window.setTimeout(() => {
        setStatus('');
        setIsSubmitting(false);
      }, 3000);
    }
  };

  const isFormValid = useMemo(() => {
    return FIELD_KEYS.every((key) => !VALIDATION_RULES[key](formData[key]));
  }, [formData]);

  const contactInfo: ContactInfoItem[] = [
    {
      icon: <FaEnvelope />,
      label: 'Email',
      value: 'puranikchetan97@gmail.com',
      href: 'mailto:puranikchetan97@gmail.com',
    },
    {
      icon: <FaMapMarkerAlt />,
      label: 'Location',
      value: 'Bengaluru, India',
      href: '#',
    },
  ];

  const socialLinks: SocialLinkItem[] = [
    {
      icon: <FaLinkedin />,
      href: 'https://www.linkedin.com/in/prabhanjanpuranik/',
      label: 'LinkedIn',
    },
    {
      icon: <FaGithub />,
      href: 'https://github.com/prabhanjansp',
      label: 'GitHub',
    },
    {
      icon: <FaInstagram />,
      href: 'https://instagram.com/notprabhanjan/',
      label: 'Instagram',
    },
  ];

  return (
    <motion.section
      id={id}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className={`relative min-h-screen py-16 sm:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden ${
        darkMode ? 'bg-zinc-900' : 'bg-zinc-50'
      }`}
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute -top-32 -right-32 w-[28rem] h-[28rem] rounded-full blur-3xl ${
            darkMode ? 'bg-orange-500/10' : 'bg-orange-300/20'
          }`}
        />
        <div
          className={`absolute -bottom-32 -left-32 w-[28rem] h-[28rem] rounded-full blur-3xl ${
            darkMode ? 'bg-indigo-500/10' : 'bg-indigo-300/20'
          }`}
        />
        <GridBackground darkMode={darkMode} />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="flex items-center gap-3 mb-4"
        >
          <span
            className={`inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.25em] ${
              darkMode ? 'text-orange-400' : 'text-orange-600'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
            {'// get in touch'}
          </span>
          <span
            className={`flex-1 h-px ${
              darkMode ? 'bg-zinc-700' : 'bg-zinc-200'
            }`}
          />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className={`text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight mb-3 ${
            darkMode ? 'text-white' : 'text-zinc-900'
          }`}
        >
          Let&apos;s{' '}
          <span className="bg-gradient-to-r from-orange-500 via-rose-500 to-indigo-500 bg-clip-text text-transparent">
            Connect
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className={`max-w-2xl text-sm sm:text-base mb-12 ${
            darkMode ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          Have a project in mind? Let&apos;s collaborate and build something
          amazing together.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
          {/* Contact Info - Left Side */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-2"
          >
            <div
              className={`relative h-full rounded-2xl overflow-hidden border backdrop-blur-sm transition-all duration-300 ${
                darkMode
                  ? 'bg-zinc-800/80 border-zinc-700 hover:border-orange-500/50'
                  : 'bg-white border-zinc-200 hover:border-orange-400'
              } shadow-md hover:shadow-2xl`}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500 to-rose-500"
                style={{ filter: 'blur(40px)', opacity: 0.08 }}
              />

              <div className="relative p-5 sm:p-6 flex flex-col h-full">
                <h3
                  className={`text-base sm:text-lg font-bold mb-5 flex items-center gap-2 ${
                    darkMode ? 'text-orange-400' : 'text-orange-600'
                  }`}
                >
                  <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.25em]">
                    <span className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-pulse" />
                    Contact Info
                  </span>
                </h3>

                <div className="space-y-2.5 mb-6">
                  {contactInfo.map((item, idx) => (
                    <motion.a
                      key={idx}
                      href={item.href}
                      whileHover={{ x: 4 }}
                      className={`flex items-center gap-3 p-3 rounded-xl transition-all ${
                        darkMode ? 'hover:bg-zinc-700/50' : 'hover:bg-orange-50'
                      }`}
                    >
                      <div
                        className={`p-2 rounded-lg ${
                          darkMode
                            ? 'bg-orange-900/30 text-orange-400'
                            : 'bg-orange-100 text-orange-600'
                        }`}
                      >
                        {item.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div
                          className={`text-[10px] font-mono font-semibold uppercase tracking-wider ${
                            darkMode ? 'text-zinc-400' : 'text-zinc-500'
                          }`}
                        >
                          {item.label}
                        </div>
                        <div
                          className={`text-sm truncate font-mono ${
                            darkMode ? 'text-zinc-200' : 'text-zinc-800'
                          }`}
                        >
                          {item.value}
                        </div>
                      </div>
                    </motion.a>
                  ))}
                </div>

                <div className="mb-6">
                  <h4
                    className={`text-[10px] font-mono font-semibold uppercase tracking-wider mb-3 ${
                      darkMode ? 'text-zinc-400' : 'text-zinc-500'
                    }`}
                  >
                    Connect Socially
                  </h4>
                  <div className="flex gap-2">
                    {socialLinks.map((social, idx) => (
                      <motion.a
                        key={idx}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ y: -3, scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className={`p-2.5 rounded-xl transition-all ${
                          darkMode
                            ? 'bg-zinc-700/50 hover:bg-zinc-600 text-orange-400'
                            : 'bg-orange-50 hover:bg-orange-100 text-orange-600'
                        }`}
                        aria-label={social.label}
                      >
                        {social.icon}
                      </motion.a>
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-4 border-t border-zinc-700/40">
                  <div
                    className={`p-3 rounded-xl ${
                      darkMode ? 'bg-zinc-700/30' : 'bg-orange-50/50'
                    }`}
                  >
                    <p
                      className={`text-xs font-mono ${
                        darkMode ? 'text-zinc-400' : 'text-zinc-600'
                      }`}
                    >
                      ⚡ Usually responds within 24 hours
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form - Right Side */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-3"
          >
            <div
              className={`relative rounded-2xl overflow-hidden border backdrop-blur-sm transition-all duration-300 ${
                darkMode
                  ? 'bg-zinc-800/80 border-zinc-700 hover:border-orange-500/50'
                  : 'bg-white border-zinc-200 hover:border-orange-400'
              } shadow-md hover:shadow-2xl`}
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-orange-500 to-rose-500"
                style={{ filter: 'blur(40px)', opacity: 0.08 }}
              />

              <div className="relative p-5 sm:p-6">
                <div className="flex items-center gap-2 mb-5">
                  <FaComment
                    className={darkMode ? 'text-orange-400' : 'text-orange-600'}
                  />
                  <h3
                    className={`text-base sm:text-lg font-bold flex items-center gap-2 ${
                      darkMode ? 'text-orange-400' : 'text-orange-600'
                    }`}
                  >
                    <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs font-mono font-semibold uppercase tracking-[0.25em]">
                      Send Message
                    </span>
                  </h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        className={`block text-[10px] font-mono font-semibold uppercase tracking-wider mb-1.5 ${
                          darkMode ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        Name *
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-3 py-2.5 rounded-lg text-sm font-mono border transition-all ${
                            errors.name && touched.name
                              ? darkMode
                                ? 'border-red-500 bg-red-900/20'
                                : 'border-red-500 bg-red-50'
                              : darkMode
                                ? 'bg-zinc-700/50 border-zinc-600 focus:border-orange-500'
                                : 'bg-white border-zinc-200 focus:border-orange-500'
                          } outline-none`}
                          placeholder="Your name"
                        />
                        {touched.name && !errors.name && formData.name && (
                          <FaCheck className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 text-xs" />
                        )}
                      </div>
                      {touched.name && errors.name && (
                        <p
                          className={`text-[10px] font-mono mt-1 flex items-center gap-1 ${
                            darkMode ? 'text-red-400' : 'text-red-500'
                          }`}
                        >
                          <FaExclamationCircle className="text-[10px]" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        className={`block text-[10px] font-mono font-semibold uppercase tracking-wider mb-1.5 ${
                          darkMode ? 'text-zinc-300' : 'text-zinc-700'
                        }`}
                      >
                        Email *
                      </label>
                      <div className="relative">
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          className={`w-full px-3 py-2.5 rounded-lg text-sm font-mono border transition-all ${
                            errors.email && touched.email
                              ? darkMode
                                ? 'border-red-500 bg-red-900/20'
                                : 'border-red-500 bg-red-50'
                              : darkMode
                                ? 'bg-zinc-700/50 border-zinc-600 focus:border-orange-500'
                                : 'bg-white border-zinc-200 focus:border-orange-500'
                          } outline-none`}
                          placeholder="your@email.com"
                        />
                        {touched.email && !errors.email && formData.email && (
                          <FaCheck className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 text-xs" />
                        )}
                      </div>
                      {touched.email && errors.email && (
                        <p
                          className={`text-[10px] font-mono mt-1 flex items-center gap-1 ${
                            darkMode ? 'text-red-400' : 'text-red-500'
                          }`}
                        >
                          <FaExclamationCircle className="text-[10px]" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      className={`block text-[10px] font-mono font-semibold uppercase tracking-wider mb-1.5 ${
                        darkMode ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Subject *
                    </label>
                    <div className="relative">
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full px-3 py-2.5 rounded-lg text-sm font-mono border transition-all ${
                          errors.subject && touched.subject
                            ? darkMode
                              ? 'border-red-500 bg-red-900/20'
                              : 'border-red-500 bg-red-50'
                            : darkMode
                              ? 'bg-zinc-700/50 border-zinc-600 focus:border-orange-500'
                              : 'bg-white border-zinc-200 focus:border-orange-500'
                        } outline-none`}
                        placeholder="What's this about?"
                      />
                      {touched.subject &&
                        !errors.subject &&
                        formData.subject && (
                          <FaCheck className="absolute right-3 top-1/2 -translate-y-1/2 text-green-500 text-xs" />
                        )}
                    </div>
                    {touched.subject && errors.subject && (
                      <p
                        className={`text-[10px] font-mono mt-1 flex items-center gap-1 ${
                          darkMode ? 'text-red-400' : 'text-red-500'
                        }`}
                      >
                        <FaExclamationCircle className="text-[10px]" />
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      className={`block text-[10px] font-mono font-semibold uppercase tracking-wider mb-1.5 ${
                        darkMode ? 'text-zinc-300' : 'text-zinc-700'
                      }`}
                    >
                      Message *
                    </label>
                    <div className="relative">
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className={`w-full px-3 py-2.5 rounded-lg text-sm font-mono border resize-none transition-all ${
                          errors.message && touched.message
                            ? darkMode
                              ? 'border-red-500 bg-red-900/20'
                              : 'border-red-500 bg-red-50'
                            : darkMode
                              ? 'bg-zinc-700/50 border-zinc-600 focus:border-orange-500'
                              : 'bg-white border-zinc-200 focus:border-orange-500'
                        } outline-none`}
                        placeholder="Tell me about your project..."
                      />
                      {touched.message &&
                        !errors.message &&
                        formData.message && (
                          <FaCheck className="absolute right-3 top-3 text-green-500 text-xs" />
                        )}
                    </div>
                    {touched.message && errors.message && (
                      <p
                        className={`text-[10px] font-mono mt-1 flex items-center gap-1 ${
                          darkMode ? 'text-red-400' : 'text-red-500'
                        }`}
                      >
                        <FaExclamationCircle className="text-[10px]" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'sending' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`flex items-center gap-3 p-3 rounded-lg ${
                        darkMode ? 'bg-orange-900/20' : 'bg-blue-50'
                      }`}
                    >
                      <FaSpinner className="animate-spin text-orange-500" />
                      <span
                        className={`text-sm font-mono ${
                          darkMode ? 'text-orange-300' : 'text-blue-600'
                        }`}
                      >
                        Sending...
                      </span>
                    </motion.div>
                  )}

                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`flex items-center gap-3 p-3 rounded-lg ${
                        darkMode ? 'bg-green-900/20' : 'bg-green-50'
                      }`}
                    >
                      <FaCheckCircle className="text-green-500" />
                      <div>
                        <p
                          className={`text-sm font-medium font-mono ${
                            darkMode ? 'text-green-300' : 'text-green-700'
                          }`}
                        >
                          Message sent successfully!
                        </p>
                        <p
                          className={`text-xs font-mono ${
                            darkMode ? 'text-green-300/70' : 'text-green-600'
                          }`}
                        >
                          I&apos;ll get back to you within 24 hours.
                        </p>
                      </div>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className={`flex items-center gap-3 p-3 rounded-lg ${
                        darkMode ? 'bg-red-900/20' : 'bg-red-50'
                      }`}
                    >
                      <FaTimes
                        className={darkMode ? 'text-red-400' : 'text-red-500'}
                      />
                      <p
                        className={`text-sm font-mono ${
                          darkMode ? 'text-red-300' : 'text-red-600'
                        }`}
                      >
                        Something went wrong. Please try again.
                      </p>
                    </motion.div>
                  )}

                  <motion.button
                    whileHover={{ scale: isFormValid ? 1.01 : 1 }}
                    whileTap={{ scale: isFormValid ? 0.98 : 1 }}
                    type="submit"
                    disabled={isSubmitting || !isFormValid}
                    className={`w-full py-3 rounded-lg font-mono font-medium text-sm flex items-center justify-center gap-2 transition-all ${
                      isFormValid && !isSubmitting
                        ? 'bg-gradient-to-r from-orange-500 to-rose-500 hover:from-orange-600 hover:to-rose-600 text-white shadow-lg shadow-orange-500/20'
                        : darkMode
                          ? 'bg-zinc-700 text-zinc-400 cursor-not-allowed'
                          : 'bg-zinc-200 text-zinc-400 cursor-not-allowed'
                    }`}
                  >
                    {isSubmitting ? (
                      <>
                        <FaSpinner className="animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <FaArrowRight className="text-xs" />
                      </>
                    )}
                  </motion.button>
                </form>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className={`mt-6 text-center ${
                darkMode ? 'text-zinc-500' : 'text-zinc-400'
              }`}
            >
              <p className="text-xs font-mono">
                © {new Date().getFullYear()} Prabhanjan Puranik
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;
