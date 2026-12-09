import { afterEach, describe, expect, it } from 'vitest';
import { cleanup, render, screen } from '@testing-library/react';
import { Announcement } from '../../client/components/Announcement';

afterEach(cleanup);

describe('announcement banner', () => {
  it('shows a busy loading state (AC-A1)', () => {
    render(<Announcement state="loading" />);

    const region = screen.getByRole('region', { name: 'Announcement' });
    expect(region.getAttribute('aria-busy')).toBe('true');
    expect(screen.getByRole('status').textContent).toBe('Loading announcement...');
  });

  it('shows a trimmed non-empty announcement (AC-A2)', () => {
    render(<Announcement state="ready" announcement="  Doors open at 6 PM.  " />);

    expect(screen.getByRole('status').textContent).toBe('Doors open at 6 PM.');
  });

  it.each([null, '', '   '])(
    'shows the welcome text for an absent announcement (%j) (AC-A3)',
    (announcement) => {
      render(<Announcement state="ready" announcement={announcement} />);

      expect(screen.getByRole('status').textContent)
        .toBe('Welcome to Global Event Tickets.');
    }
  );

  it('shows an unavailable message after a request failure (AC-A4)', () => {
    render(<Announcement state="unavailable" />);

    expect(screen.getByRole('status').textContent)
      .toBe('Announcements are temporarily unavailable.');
  });

  it('renders announcement HTML as text rather than elements (AC-A5)', () => {
    const { container } = render(
      <Announcement state="ready" announcement="<img src=x onerror=alert(1)>" />
    );

    expect(screen.getByRole('status').textContent).toBe('<img src=x onerror=alert(1)>');
    expect(container.querySelector('img')).toBeNull();
  });

  it('is a labelled region with a heading and live status message (AC-A6)', () => {
    render(<Announcement state="ready" announcement="Service update" />);

    expect(screen.getByRole('region', { name: 'Announcement' })).toBeTruthy();
    expect(screen.getByRole('heading', { name: 'Announcement', level: 2 })).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('Service update');
  });
});
