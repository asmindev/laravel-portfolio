import { usePage } from '@inertiajs/react';

export type SupportedLocale = 'id' | 'en';

interface SharedI18nProps {
    locale?: SupportedLocale;
    translations?: Record<string, string>;
}

export function useTranslation() {
    const { locale = 'id', translations = {} } = usePage().props as unknown as SharedI18nProps;

    const t = (key: string, fallback?: string): string => {
        const value = translations[key];
        if (typeof value === 'string' && value.length > 0) {
            return value;
        }
        return fallback ?? key;
    };

    return {
        t,
        locale,
    };
}
