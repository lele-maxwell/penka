// Menu entries for each role, grouped like the prototype. An HOD also teaches, so they see both.
import type { NavItem, NavSection } from '@/components/layout';
import { fr } from '@/i18n/fr';

const teacher = {
  home: (label: string): NavItem => ({ href: '/enseignant', label, short: 'Accueil', icon: 'home' }),
  progression: {
    href: '/enseignant/progression',
    label: fr.nav.progression,
    short: 'Prog.',
    icon: 'route',
  } as NavItem,
  results: {
    href: '/enseignant/sequences',
    label: fr.nav.sequences,
    short: 'Résultats',
    icon: 'chart',
  } as NavItem,
  stats: {
    href: '/enseignant/statistiques',
    label: fr.nav.myStats,
    short: 'Stats',
    icon: 'trend',
  } as NavItem,
  report: { href: '/enseignant/rapport', label: fr.nav.myReport, short: 'Rapport', icon: 'file' } as NavItem,
};

export function navFor(isHod: boolean): NavSection[] {
  if (!isHod) {
    return [
      { title: fr.nav.groups.pilotage, items: [teacher.home(fr.nav.teacherHome), teacher.progression] },
      { title: fr.nav.groups.analysis, items: [teacher.results, teacher.stats] },
      { title: fr.nav.groups.reports, items: [teacher.report] },
    ];
  }
  return [
    {
      title: fr.nav.groups.pilotage,
      items: [{ href: '/hod', label: fr.nav.hodHome, short: 'Accueil', icon: 'grid' }],
    },
    {
      title: fr.nav.groups.analysis,
      items: [{ href: '/hod/analyses', label: fr.nav.analyses, short: 'Stats', icon: 'trend' }],
    },
    {
      title: fr.nav.groups.reports,
      items: [{ href: '/hod/rapport', label: fr.nav.report, short: 'Rapport', icon: 'file' }],
    },
    {
      title: fr.nav.groups.admin,
      items: [{ href: '/hod/gestion', label: fr.nav.management, short: 'Gestion', icon: 'users' }],
    },
    {
      title: fr.nav.myClasses,
      items: [
        teacher.home(fr.nav.myDashboard),
        teacher.progression,
        teacher.results,
        { ...teacher.stats, label: 'Mes statistiques' },
        teacher.report,
      ],
    },
  ];
}
