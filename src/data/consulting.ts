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

function resolveBookingUrl(value: string): string | undefined {
  if (!value) return undefined;
  const url = new URL(value);
  if (
    url.origin !== 'https://cal.com' ||
    url.username ||
    url.password ||
    url.pathname === '/' ||
    url.search ||
    url.hash
  ) {
    throw new Error('PUBLIC_CAL_BOOKING_URL must be a public HTTPS Cal.com profile or event URL.');
  }
  return url.href;
}

export const bookingUrl = resolveBookingUrl(String(import.meta.env.PUBLIC_CAL_BOOKING_URL ?? '').trim());
