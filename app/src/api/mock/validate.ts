// Server-side style checks (the real API validates every input too, AGENTS.md section 5).
import { ApiError } from '../errors';

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function check(ok: boolean, message: string): asserts ok {
  if (!ok) throw new ApiError('invalid', message);
}

export const clean = (s: string) => s.trim().replace(/\s+/g, ' ');
