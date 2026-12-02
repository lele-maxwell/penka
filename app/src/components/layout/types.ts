import type { IconName } from '@/components/icons/Icon';

export type NavItem = { href: string; label: string; icon: IconName };
export type NavSection = { title?: string; items: NavItem[] };
export type ShellUser = { name: string; subtitle: string };
