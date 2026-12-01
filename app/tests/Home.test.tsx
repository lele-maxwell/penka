import { render, screen } from '@testing-library/react-native';

import Home from '../src/app/Home';

test('shows the Penka name', async () => {
  await render(<Home />);
  expect(screen.getByText('Penka')).toBeTruthy();
  expect(screen.getByText('Suivi pédagogique')).toBeTruthy();
});
