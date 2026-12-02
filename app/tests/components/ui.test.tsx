import { fireEvent, render, screen } from '@testing-library/react-native';

import { Badge, Chips, initialsOf, TextField } from '@/components/ui';

test('initials put the first name first', () => {
  expect(initialsOf('NGUEMO Paul')).toBe('PN');
  expect(initialsOf('Awa')).toBe('A');
});

test('badge shows its label', async () => {
  await render(<Badge label="À jour" tone="green" />);
  expect(screen.getByText('À jour')).toBeTruthy();
});

test('chips report the chosen key', async () => {
  const onChange = jest.fn();
  await render(
    <Chips
      items={[
        { key: '6e', label: '6e' },
        { key: '5e', label: '5e' },
      ]}
      value="6e"
      onChange={onChange}
    />,
  );
  fireEvent.press(screen.getByText('5e'));
  expect(onChange).toHaveBeenCalledWith('5e');
});

test('text field shows its error', async () => {
  await render(
    <TextField label="E-mail" value="" onChangeText={() => {}} error="Adresse e-mail invalide." />,
  );
  expect(screen.getByText('Adresse e-mail invalide.')).toBeTruthy();
});
