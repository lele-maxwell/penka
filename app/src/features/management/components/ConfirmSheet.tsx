import { Sheet } from '@/components/feedback/Sheet';
import { AppText, Notice } from '@/components/ui';

type Props = {
  title: string;
  text: string;
  confirm: string;
  onConfirm: () => void;
  onClose: () => void;
  busy?: boolean;
  error?: string | null;
};

export function ConfirmSheet({ title, text, confirm, onConfirm, onClose, busy, error }: Props) {
  return (
    <Sheet
      visible
      title={title}
      onClose={onClose}
      primary={{ label: confirm, onPress: onConfirm, loading: busy }}
    >
      <AppText>{text}</AppText>
      {error ? <Notice tone="error">{error}</Notice> : null}
    </Sheet>
  );
}
