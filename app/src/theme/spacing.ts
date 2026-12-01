// Spacing and corner sizes. Use these instead of raw numbers so screens stay consistent.
export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;

export const radius = { sm: 8, md: 12, lg: 16, xl: 20, pill: 999 } as const;

// Screen widths where the layout changes (see hooks/useBreakpoint.ts).
export const breakpoints = { tablet: 640, desktop: 1000 } as const;

// Smallest touch target on a phone.
export const touch = 44;
