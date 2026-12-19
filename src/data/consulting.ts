export const consultingServices = [
  {
    title: 'Career & Engineering Mentorship',
    description: 'Technical growth, engineering practices, and career development.',
  },
  {
    title: 'Software Architecture & Cloud',
    description: 'Backend and platform architecture, system design, AWS, and delivery practices.',
  },
  {
    title: 'AI-Assisted Development',
    description: 'Practical guidance on coding assistants, developer tooling, agents, and engineering workflows.',
  },
] as const;

const BOOKING_URL_ERROR =
  'PUBLIC_CAL_BOOKING_URL must be a public Cal.com profile or event URL, e.g. https://cal.com/your-username.';

function resolveBookingUrl(value: string): string | undefined {
  if (!value) return undefined;
  // Accept values pasted without a scheme, such as "cal.com/your-username".
  const withScheme = /^[a-z][a-z\d+.-]*:\/\//i.test(value) ? value : `https://${value}`;
  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    throw new Error(`${BOOKING_URL_ERROR} Received: "${value}"`);
  }
  if (url.hostname === 'www.cal.com') url.hostname = 'cal.com';
  if (url.origin !== 'https://cal.com' || url.username || url.password || url.pathname === '/') {
    throw new Error(`${BOOKING_URL_ERROR} Received: "${value}"`);
  }
  // Query parameters (e.g. ?duration=30) are valid Cal.com options; fragments are not needed.
  url.hash = '';
  return url.href;
}

export const bookingUrl = resolveBookingUrl(String(import.meta.env.PUBLIC_CAL_BOOKING_URL ?? '').trim());
