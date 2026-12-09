export type AnnouncementState = 'loading' | 'ready' | 'unavailable';

interface AnnouncementProps {
  state: AnnouncementState;
  announcement?: string | null;
}

const WELCOME_MESSAGE = 'Welcome to Global Event Tickets.';

export function Announcement({ state, announcement }: AnnouncementProps) {
  let message: string;
  if (state === 'loading') {
    message = 'Loading announcement...';
  } else if (state === 'unavailable') {
    message = 'Announcements are temporarily unavailable.';
  } else {
    message = announcement?.trim() || WELCOME_MESSAGE;
  }

  return (
    <section
      className={`announcement${state === 'unavailable' ? ' announcement--unavailable' : ''}`}
      aria-labelledby="announcement-title"
      aria-busy={state === 'loading'}
    >
      <h2 id="announcement-title">Announcement</h2>
      <p role="status">{message}</p>
    </section>
  );
}
