import { screen } from '@testing-library/react-native';
import { renderRouter } from 'expo-router/testing-library';

import { LandingScreen } from '@/features/landing/LandingScreen';

test('the welcome page explains how to start', async () => {
  await renderRouter({ index: LandingScreen }, { initialUrl: '/' });
  expect(screen.getByText('Votre département prêt en trois étapes')).toBeTruthy();
  expect(screen.getAllByText('Créer mon département').length).toBeGreaterThan(0);
  expect(screen.queryByText(/\bIA\b/)).toBeNull();
});
