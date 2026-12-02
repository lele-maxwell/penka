// The single API object used by hooks. Today it is the mock; with the backend it becomes the HTTP client
// (chosen by EXPO_PUBLIC_API_URL), and nothing else in the app changes.
import type { PenkaApi } from './contract';
import { createMockApi } from './mock';

export const api: PenkaApi = createMockApi();

export const isMockApi = true;
