export const SITE_URL = 'https://hussard.group';
export const HUSSARD_AI_URL = 'https://ai.hussard.group';
export const HUSSARD_MANUFACTURING_URL = 'https://manufacturing.hussard.group';
export const EMAIL = 'hussard.group@proton.me';

export const LOCALES = ['en', 'fr'] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = 'en';

export function resolveLocale(param: string | undefined): Locale {
    return param === 'fr' ? 'fr' : 'en';
}

const FR_PREFIX_RE = /^\/fr(?=\/|$)/;

export function stripLocale(pathname: string): string {
    const clean = pathname.replace(FR_PREFIX_RE, '');
    return clean || '/';
}

export function localizePath(path: string, locale: Locale): string {
    const base = stripLocale(path);
    if (locale === DEFAULT_LOCALE) return base;
    return base === '/' ? '/fr' : `/fr${base}`;
}

export function canonical(path: string): string {
    const normalized = path.length > 1 && path.endsWith('/') ? path.slice(0, -1) : path;
    return `${SITE_URL}${normalized}`;
}

export function localeStaticPaths(): {
    params: { locale: string | undefined };
    props: { locale: Locale };
}[] {
    return LOCALES.map((locale) => ({
        params: { locale: locale === DEFAULT_LOCALE ? undefined : locale },
        props: { locale },
    }));
}
