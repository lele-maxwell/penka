// Temporary page for screens that arrive in the next pull requests.
import { Screen } from '@/components/layout';
import { Card, EmptyState } from '@/components/ui';

export function NextStepScreen({ title }: { title: string }) {
  return (
    <Screen title={title}>
      <Card>
        <EmptyState
          icon="clock"
          title="Bientôt disponible"
          text="Cette page arrive avec la prochaine étape."
        />
      </Card>
    </Screen>
  );
}
