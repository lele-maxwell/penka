import type { IconName } from '@/components/icons/Icon';

/** `short` is the label under the icon in the phone tab bar. */
export type NavItem = { href: string; label: string; icon: IconName; short?: string; badge?: number };
export type NavSection = { title?: string; items: NavItem[] };
export type ShellUser = { name: string; subtitle: string };
