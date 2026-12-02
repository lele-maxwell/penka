// Keeps the sign-in token in memory for API calls, and in storage so a reload stays signed in.
import { storage } from './storage';

const KEY = 'penka.session';

let token: string | null | undefined;

export const tokenStore = {
  get(): string | null {
    if (token === undefined) token = storage.get(KEY);
    return token;
  },
  set(value: string | null) {
    token = value;
    storage.set(KEY, value);
  },
};
