import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { LandingScreen } from '@/features/landing/LandingScreen';

test('the welcome page explains how to start', async () => {
  await renderRouter({ index: LandingScreen }, { initialUrl: '/' });
  expect(screen.getByText('Démarrer en trois étapes')).toBeTruthy();
  expect(screen.getByText('Créer mon département')).toBeTruthy();
  expect(screen.queryByText(/\bIA\b/)).toBeNull();
});
