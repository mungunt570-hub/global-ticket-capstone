import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { spawnSync } from 'node:child_process';

const root = resolve(import.meta.dirname, '..');
const wrangler = join(root, 'node_modules', 'wrangler', 'bin', 'wrangler.js');
const state = mkdtempSync(join(tmpdir(), 'ticket-v11-migration-'));

function run(args: string[]): string {
  const result = spawnSync(process.execPath, [wrangler, ...args], {
    cwd: root,
    encoding: 'utf8',
    env: { ...process.env, NO_COLOR: '1' },
  });
  if (result.status !== 0) {
    throw new Error(`Wrangler migration check failed (exit ${result.status}): ${result.stderr}`);
  }
  return result.stdout;
}

const execute = (...args: string[]) => run([
  'd1', 'execute', 'ticket-db', '--local', '--persist-to', state, ...args,
]);

try {
  execute('--file', 'migrations/0001_initial_v1.sql');
  execute('--command', `
    INSERT INTO events (id,title,starts_at,capacity,remaining_seats)
    VALUES ('legacy-event','Legacy','2027-01-01T00:00:00Z',2,1);
    INSERT INTO reservations (id,event_id,email,cancel_token_hash,status)
    VALUES ('legacy-res','legacy-event','legacy@example.invalid','legacy-hash','active');
  `);
  execute('--file', 'migrations/0002_seat_count_v11.sql');

  const migrated = JSON.parse(execute(
    '--command', "SELECT seat_count, status FROM reservations WHERE id='legacy-res'", '--json',
  )) as Array<{ results: Array<{ seat_count: number; status: string }> }>;
  const reservation = migrated[0]?.results[0];
  if (reservation?.seat_count !== 1 || reservation.status !== 'active') {
    throw new Error('Legacy reservation did not migrate to an active one-seat row');
  }

  execute('--command', `
    UPDATE reservations SET status = 'cancelled'
      WHERE id = 'legacy-res' AND cancel_token_hash = 'legacy-hash' AND status = 'active';
    UPDATE events SET remaining_seats = remaining_seats +
      (SELECT seat_count FROM reservations WHERE id = 'legacy-res')
      WHERE id = (SELECT event_id FROM reservations WHERE id = 'legacy-res')
      AND changes() = 1;
  `);
  const cancelled = JSON.parse(execute('--command', `
    SELECT r.seat_count, r.status, e.remaining_seats
    FROM reservations r JOIN events e ON e.id = r.event_id
    WHERE r.id = 'legacy-res'
  `, '--json')) as Array<{
    results: Array<{ seat_count: number; status: string; remaining_seats: number }>;
  }>;
  const result = cancelled[0]?.results[0];
  if (result?.seat_count !== 1 || result.status !== 'cancelled' || result.remaining_seats !== 2) {
    throw new Error('Migrated legacy reservation did not restore exactly one seat');
  }

  console.log('PASS: v1.0 row migrated with seat_count=1 and restored exactly one seat.');
} finally {
  rmSync(state, { recursive: true, force: true });
}
