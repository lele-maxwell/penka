import { fireEvent, render, screen } from '@testing-library/react-native';

import { Button } from '@/components/ui';

test('calls onPress when tapped', async () => {
  const onPress = jest.fn();
  await render(<Button label="Enregistrer" onPress={onPress} />);
  fireEvent.press(screen.getByRole('button', { name: 'Enregistrer' }));
  expect(onPress).toHaveBeenCalledTimes(1);
});

test('does nothing when disabled', async () => {
  const onPress = jest.fn();
  await render(<Button label="Enregistrer" onPress={onPress} disabled />);
  fireEvent.press(screen.getByRole('button', { name: 'Enregistrer' }));
  expect(onPress).not.toHaveBeenCalled();
});
