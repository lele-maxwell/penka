import { isActivePath } from '@/components/layout/AppShell';

test('a top-level link is active only on its own page', () => {
  expect(isActivePath('/hod', '/hod')).toBe(true);
  expect(isActivePath('/hod/analyses', '/hod')).toBe(false);
});

test('a sub-page link is active on itself and below', () => {
  expect(isActivePath('/hod/analyses', '/hod/analyses')).toBe(true);
  expect(isActivePath('/hod/analyses/classe', '/hod/analyses')).toBe(true);
  expect(isActivePath('/hod/rapport', '/hod/analyses')).toBe(false);
});
