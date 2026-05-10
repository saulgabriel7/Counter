// Counter App - Design System

export const Colors = {
    light: {
        primary: '#3b82f6',
        background: '#ffffff',
        surface: '#ffffff',
        surfaceSecondary: '#f1f5f9',

        textPrimary: '#000000',
        textSecondary: '#64748b',

        success: '#16a34a',
        warning: '#d97706',
        error: '#dc2626',

        border: '#e2e8f0',
    },
    dark: {
        primary: '#60a5fa',
        background: '#000000',
        surface: '#121212',
        surfaceSecondary: '#1e1e1e',

        textPrimary: '#ffffff',
        textSecondary: '#a1a1aa',

        success: '#22c55e',
        warning: '#f59e0b',
        error: '#ef4444',

        border: '#2e2e2e',
    },
} as const;

export const Spacing = {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
} as const;

export const BorderRadius = {
    sm: 6,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
} as const;

export const FontSize = {
    xs: 12,
    sm: 14,
    base: 16,
    lg: 18,
    xl: 20,
    '2xl': 24,
    '3xl': 30,
} as const;

export const FontWeight = {
    normal: '400' as const,
    medium: '500' as const,
    semibold: '600' as const,
    bold: '700' as const,
};
