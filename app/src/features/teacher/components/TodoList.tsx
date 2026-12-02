// "À faire": results still to enter for the current séquence and classes behind their fiche.
import { useRouter } from 'expo-router';
import { Pressable, View } from 'react-native';

import { Icon, type IconName } from '@/components/icons/Icon';
import { AppText, Card, SectionTitle } from '@/components/ui';
import { colors } from '@/theme';

import type { Overview } from '../../classes/hooks/useClassOverview';

type Todo = { key: string; icon: IconName; text: string; href: string };

export function buildTodos(o: Overview): Todo[] {
  const todos: Todo[] = [];
  const open = !o.closed.has(o.currentSequence);
  for (const c of o.classes) {
    if (open && !c.results[o.currentSequence]) {
      todos.push({
        key: `r-${c.cls.id}`,
        icon: 'edit',
        text: `Saisir les résultats de la séquence ${o.currentSequence} en ${c.cls.name}`,
        href: '/enseignant/sequences',
      });
    }
    if (c.progress.status.key === 'late' || c.progress.status.key === 'slightlyLate') {
      const n = -c.progress.status.gap;
      todos.push({
        key: `p-${c.cls.id}`,
        icon: 'route',
        text: `${c.cls.name} : ${n} leçon${n > 1 ? 's' : ''} de retard sur la fiche`,
        href: '/enseignant/progression',
      });
    }
  }
  return todos;
}

export function TodoList({ overview }: { overview: Overview }) {
  const router = useRouter();
  const todos = buildTodos(overview);
  return (
    <Card>
      <SectionTitle title="À faire" sub={todos.length ? undefined : 'Tout est à jour.'} />
      <View style={{ gap: 4 }}>
        {todos.slice(0, 6).map((t) => (
          <Pressable
            key={t.key}
            accessibilityRole="link"
            onPress={() => router.push(t.href as never)}
            style={({ pressed }) => ({
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              paddingVertical: 10,
              opacity: pressed ? 0.7 : 1,
            })}
          >
            <Icon name={t.icon} size={16} color={colors.accent} />
            <AppText style={{ flex: 1 }}>{t.text}</AppText>
            <Icon name="arrowRight" size={14} color={colors.muted} />
          </Pressable>
        ))}
      </View>
    </Card>
  );
}
