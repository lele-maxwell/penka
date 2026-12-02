// Shared French texts: menu labels and common words. Screen-only texts stay in their screen.
export const fr = {
  nav: {
    myClasses: 'Mes classes',
    department: 'Département',
    teacherHome: 'Tableau de bord',
    myDashboard: 'Mon tableau de bord',
    progression: 'Progression',
    sequences: 'Séquences',
    myStats: 'Mes statistiques',
    hodHome: 'Tableau de bord',
    analyses: 'Analyses et statistiques',
    report: 'Rapport du CE',
    management: 'Gestion',
  },
  roles: { hod: 'Chef de département', teacher: 'Enseignant' },
  common: {
    save: 'Enregistrer',
    cancel: 'Annuler',
    loading: 'Chargement…',
    saved: 'Enregistré.',
    sequence: (n: number) => `Séquence ${n}`,
    boys: 'Garçons',
    girls: 'Filles',
    total: 'Total',
    writtenBySystem: 'Rédigé par le système',
  },
} as const;
