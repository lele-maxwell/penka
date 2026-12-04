// Texts of the home page sections (French, shown as is).
import type { IconName } from '@/components/icons/Icon';

type Item = { icon: IconName; title: string; text: string };

export const FEATURES: Item[] = [
  {
    icon: 'route',
    title: 'Progression face au programme',
    text: 'Les fiches de progression harmonisées nationales sont chargées par niveau. Chaque classe affiche en avance, à jour ou en retard, au nombre de séances près.',
  },
  {
    icon: 'chart',
    title: 'Statistiques sans calcul',
    text: 'Taux de réussite garçons, filles et total, couverture des heures, des leçons, des TP et du numérique. Les synthèses s’additionnent toujours.',
  },
  {
    icon: 'sparkle',
    title: 'Rapport rédigé par le système',
    text: 'Analyse critique, causes, stratégies et plan d’action du Conseil d’Enseignement, rédigés à partir des chiffres. L’enseignant relit et valide.',
  },
  {
    icon: 'users',
    title: 'Supervision du département',
    text: 'Le chef de département voit chaque classe, repère les difficultés et suit l’exécution des résolutions d’un conseil à l’autre.',
  },
];

export const GUARANTEES: Item[] = [
  {
    icon: 'shield',
    title: 'Aucune donnée d’élève',
    text: 'Seuls des effectifs par classe sont saisis. Aucun nom, aucune note individuelle.',
  },
  {
    icon: 'wifiOff',
    title: 'Hors connexion',
    text: 'Cochez une séance sans réseau. La synchronisation se fait au retour de la connexion.',
  },
  {
    icon: 'check',
    title: 'Contrôles avant envoi',
    text: 'Évalués ≤ effectif, admis ≤ évalués. Les incohérences sont bloquées à la saisie.',
  },
  {
    icon: 'file',
    title: 'Format officiel',
    text: 'Le rapport reprend la structure du rapport du CE, exportable en Word et PDF.',
  },
  {
    icon: 'book',
    title: 'Programme national',
    text: 'Fiches harmonisées MINESEC fournies par matière, de la 6e à la Tle, re-datées sur le calendrier de l’année.',
  },
  {
    icon: 'layers',
    title: 'S’installe comme une application',
    text: 'Ouvrez Penka dans le navigateur, puis « Ajouter à l’écran d’accueil ». Même application sur ordinateur et téléphone.',
  },
  {
    icon: 'building',
    title: 'Départements séparés',
    text: 'Chaque département (un établissement, une matière) a ses propres données. Même dans un lycée, les départements ne se voient pas.',
  },
];

export const STEPS: Item[] = [
  {
    icon: 'mail',
    title: 'Le chef de département s’inscrit',
    text: 'Il crée son compte avec son adresse e-mail.',
  },
  {
    icon: 'building',
    title: 'Il crée son département',
    text: 'Établissement, ville et matière. Les fiches nationales de la matière sont chargées.',
  },
  {
    icon: 'users',
    title: 'Il invite ses enseignants',
    text: 'Chaque enseignant reçoit un lien, choisit son mot de passe et retrouve ses classes.',
  },
];

export const METHOD: Item[] = [
  {
    icon: 'check',
    title: 'Après chaque leçon',
    text: 'Cochez la séance dans la fiche de progression. Indiquez si un TP ou une ressource numérique a été utilisé.',
  },
  {
    icon: 'edit',
    title: 'Après chaque séquence',
    text: 'Saisissez évalués G/F et moyennes ≥ 10 G/F pour chaque classe. Penka vérifie la cohérence.',
  },
  {
    icon: 'sparkle',
    title: 'Avant le conseil',
    text: 'Relisez l’analyse rédigée par le système, ajustez-la, envoyez-la au chef de département.',
  },
];

export const REFERENCES = [
  'Fiches de progression harmonisées',
  'Approche par compétences (APC)',
  'Rapport du Conseil d’Enseignement',
  'Épreuves BEPC · Probatoire · Bac',
];

export const BAND = [
  ['10 s', 'pour cocher une séance faite'],
  ['30 s', 'par classe pour saisir une séquence'],
  ['5 min', 'pour relire et valider son rapport'],
] as const;
