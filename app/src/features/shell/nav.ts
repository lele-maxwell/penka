// Menu entries for each role. An HOD also teaches, so they see both groups.
import type { NavSection } from '@/components/layout';
import { fr } from '@/i18n/fr';

const teacherItems = (homeLabel: string) => [
  { href: '/enseignant', label: homeLabel, icon: 'home' as const },
  { href: '/enseignant/progression', label: fr.nav.progression, icon: 'route' as const },
  { href: '/enseignant/sequences', label: fr.nav.sequences, icon: 'edit' as const },
  { href: '/enseignant/statistiques', label: fr.nav.myStats, icon: 'chart' as const },
];

export function navFor(isHod: boolean): NavSection[] {
  if (!isHod) return [{ items: teacherItems(fr.nav.teacherHome) }];
  return [
    {
      title: fr.nav.department,
      items: [
        { href: '/hod', label: fr.nav.hodHome, icon: 'grid' },
        { href: '/hod/analyses', label: fr.nav.analyses, icon: 'trend' },
        { href: '/hod/rapport', label: fr.nav.report, icon: 'file' },
        { href: '/hod/gestion', label: fr.nav.management, icon: 'users' },
      ],
    },
    { title: fr.nav.myClasses, items: teacherItems(fr.nav.myDashboard) },
  ];
}
