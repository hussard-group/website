import {
    alternates,
    type BreadcrumbEntry,
    breadcrumbs,
    type FeedChannel,
    graph,
    type LlmsPage,
    normalize,
    organization,
    type SchemaNode,
    type SitemapEntry,
    serialize,
    webpage,
    website,
} from '@hussard-group/shared-ts/seo';
import type { EmitPlan, MarkdownArtifact } from '@hussard-group/shared-ts/seo/build';
import { gitLastModified } from '@hussard-group/shared-ts/seo/build';
import { messages, sectionKeys, UPDATED } from '../lib/content';
import { imageUrl, responsiveImage, widthsOf } from '../lib/media';
import {
    DEFAULT_LOCALE,
    EMAIL,
    HUSSARD_AI_URL,
    HUSSARD_MANUFACTURING_URL,
    LOCALES,
    type Locale,
    localizePath,
    SITE_URL,
} from '../lib/site';

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const HUSSARD_AI_ORG_ID = `${HUSSARD_AI_URL}/#organization`;

/* Open Graph consumers fetch a single raster: the nearest generated variant
   to the 1200px reference width, content-addressed on the media CDN. */
const ogSource = responsiveImage('/assets/images/horse.webp');
if (!ogSource) throw new Error('og image missing from media manifest');

const ogWidths = widthsOf('/assets/images/horse.webp');
if (!ogWidths) throw new Error('og image missing from media manifest');
const ogWidth = ogWidths.reduce((best, value) =>
    Math.abs(value - 1200) < Math.abs(best - 1200) ? value : best,
);
export const OG_IMAGE = imageUrl('/assets/images/horse.webp', 1200);
export const OG_IMAGE_WIDTH = ogWidth;
export const OG_IMAGE_HEIGHT = Math.round((ogSource.height * ogWidth) / ogSource.width);

export interface PageGraphInput {
    readonly canonicalUrl: string;
    readonly title: string;
    readonly description: string;
    readonly locale: Locale;
    readonly pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | undefined;
    readonly breadcrumbs?: readonly BreadcrumbEntry[] | undefined;
    readonly dateModified?: string | undefined;
}

/** Build the complete, @id-linked Schema.org @graph for any hussard.group page. */
export function buildPageSchema(input: PageGraphInput): string {
    const dict = messages(input.locale);
    const breadcrumbId = input.breadcrumbs?.length ? `${input.canonicalUrl}#breadcrumb` : undefined;
    const nodes: SchemaNode[] = [
        organization({
            id: ORG_ID,
            name: 'Hussard Group',
            url: `${SITE_URL}/`,
            description: dict['site.description'].format(),
            email: EMAIL,
            logo: {
                '@type': 'ImageObject',
                url: `${SITE_URL}/logo.svg`,
                width: 250,
                height: 250,
            },
            address: {
                '@type': 'PostalAddress',
                addressLocality: 'Paris',
                addressCountry: 'FR',
            },
            knowsAbout: [
                'Artificial Intelligence',
                'Autonomous Systems',
                'Computer Vision',
                'Physical Perception',
            ],
            subIds: [HUSSARD_AI_ORG_ID],
        }),
        website({
            id: WEBSITE_ID,
            name: 'Hussard',
            url: `${SITE_URL}/`,
            publisherId: ORG_ID,
            inLanguage: [...LOCALES],
        }),
        webpage({
            id: `${input.canonicalUrl}#webpage`,
            type: input.pageType ?? 'WebPage',
            url: input.canonicalUrl,
            name: input.title,
            description: input.description,
            inLanguage: input.locale,
            websiteId: WEBSITE_ID,
            aboutId: ORG_ID,
            breadcrumbId,
            dateModified: input.dateModified ?? UPDATED,
        }),
    ];

    if (input.breadcrumbs?.length && breadcrumbId) {
        nodes.push(breadcrumbs(breadcrumbId, input.breadcrumbs));
    }

    return serialize(graph(nodes));
}

interface RouteDefinition {
    readonly basePath: string;
    readonly sources: readonly string[];
    readonly section: string;
    readonly pageContent: (locale: Locale) => {
        readonly title: string;
        readonly description: string;
        readonly markdown: string;
    };
}

const ROUTES: readonly RouteDefinition[] = [
    {
        basePath: '/',
        sources: [
            'src/pages/[...locale]/index.astro',
            'src/lib/content.ts',
            'src/components/Hero.astro',
            'src/components/Manifesto.astro',
            'src/components/Definition.astro',
            'src/components/Enemy.astro',
            'src/components/Company.astro',
            'src/components/Cta.astro',
        ],
        section: 'Overview',
        pageContent: (locale) => {
            const d = messages(locale);
            const title = d['site.title'].format();
            const description = d['site.description'].format();
            const markdown = [
                `# ${d['home.hero.title'].format()}`,
                '',
                `## ${d['home.manifesto.eyebrow'].format()}`,
                '',
                d['home.manifesto.law.body1'].format(),
                '',
                d['home.manifesto.law.body2'].format(),
                '',
                d['home.manifesto.first.body1'].format(),
                '',
                d['home.manifesto.first.body2'].format(),
                '',
                d['home.manifesto.fire.body1'].format(),
                '',
                d['home.manifesto.fire.body2'].format(),
                '',
                d['home.manifesto.trace.body1'].format(),
                '',
                d['home.manifesto.trace.body2'].format(),
                '',
                `## ${d['home.definition.eyebrow'].format()}`,
                '',
                d['nav.home'].format(),
                '',
                `### ${d['home.definition.rider.title'].format()}`,
                '',
                d['home.definition.rider.body'].format(),
                '',
                `### ${d['home.definition.writer.title'].format()}`,
                '',
                d['home.definition.writer.body'].format(),
                '',
                `### ${d['home.definition.engineer.title'].format()}`,
                '',
                d['home.definition.engineer.body'].format(),
                '',
                `## ${d['home.enemy.title'].format()}`,
                '',
                d['home.enemy.body1'].format(),
                '',
                d['home.enemy.body2'].format(),
                '',
                d['home.enemy.body3'].format(),
                '',
                d['home.enemy.body4'].format(),
                '',
                d['home.enemy.body5'].format(),
                '',
                `## ${d['home.ai.title'].format()}`,
                '',
                d['home.ai.body1'].format(),
                '',
                d['home.ai.body2'].format(),
                '',
                `- [${d['home.ai.action'].format()}](${HUSSARD_AI_URL})`,
                '',
                `## ${d['home.manufacturing.title'].format()}`,
                '',
                d['home.manufacturing.body1'].format(),
                '',
                d['home.manufacturing.body2'].format(),
                '',
                `- [${d['home.manufacturing.action'].format()}](${HUSSARD_MANUFACTURING_URL})`,
                '',
                `## ${d['home.cta.title'].format()}`,
                '',
                `- [${d['home.cta.action'].format()}](mailto:${EMAIL})`,
            ].join('\n');
            return { title, description, markdown };
        },
    },
    {
        basePath: '/legal-notice',
        sources: ['src/pages/[...locale]/legal-notice.astro', 'src/lib/content.ts'],
        section: 'Legal',
        pageContent: (locale) => {
            const d = messages(locale);
            const sections = sectionKeys(locale, 'legal', [
                'publisher',
                'director',
                'hosting',
                'property',
            ]);
            return {
                title: d['legal.pageTitle'].format(),
                description: d['legal.description'].format(),
                markdown: [
                    `# ${d['legal.title'].format()}`,
                    '',
                    ...sections.flatMap((s) => [`## ${s.title}`, '', s.body, '']),
                ].join('\n'),
            };
        },
    },
    {
        basePath: '/privacy',
        sources: ['src/pages/[...locale]/privacy.astro', 'src/lib/content.ts'],
        section: 'Legal',
        pageContent: (locale) => {
            const d = messages(locale);
            const sections = sectionKeys(locale, 'privacy', [
                'controller',
                'collect',
                'purpose',
                'basis',
                'retention',
                'rights',
                'cookies',
                'third',
            ]);
            return {
                title: d['privacy.pageTitle'].format(),
                description: d['privacy.description'].format(),
                markdown: [
                    `# ${d['privacy.title'].format()}`,
                    '',
                    ...sections.flatMap((s) => [`## ${s.title}`, '', s.body, '']),
                ].join('\n'),
            };
        },
    },
    {
        basePath: '/terms',
        sources: ['src/pages/[...locale]/terms.astro', 'src/lib/content.ts'],
        section: 'Legal',
        pageContent: (locale) => {
            const d = messages(locale);
            const sections = sectionKeys(locale, 'terms', [
                'accept',
                'use',
                'property',
                'disclaimer',
                'liability',
                'law',
                'changes',
                'contact',
            ]);
            return {
                title: d['terms.pageTitle'].format(),
                description: d['terms.description'].format(),
                markdown: [
                    `# ${d['terms.title'].format()}`,
                    '',
                    ...sections.flatMap((s) => [`## ${s.title}`, '', s.body, '']),
                ].join('\n'),
            };
        },
    },
];

/** Build the complete static SEO emission plan for hussard.group using git commit history. */
export async function buildEmitPlan(cwd: string): Promise<EmitPlan> {
    const sitemapEntries: SitemapEntry[] = [];
    const llmsPages: LlmsPage[] = [];
    const markdownPages: MarkdownArtifact[] = [];

    const routeEntries = await Promise.all(
        ROUTES.map(async (def) => [def, await gitLastModified(cwd, def.sources)] as const),
    );

    for (const [def, lastmod] of routeEntries) {
        const altLinks = alternates({
            origin: SITE_URL,
            path: def.basePath,
            locales: LOCALES,
            defaultLocale: DEFAULT_LOCALE,
            localize: (path, l) => localizePath(path, l as Locale),
        });

        for (const locale of LOCALES) {
            const route = localizePath(def.basePath, locale);
            const loc = normalize(SITE_URL, route);
            const content = def.pageContent(locale);

            sitemapEntries.push({
                loc,
                lastmod,
                alternates: altLinks,
            });

            llmsPages.push({
                title: content.title,
                url: loc,
                description: content.description,
                markdown: content.markdown,
                lang: locale,
                updated: lastmod,
                section: locale === 'fr' ? `${def.section} (FR)` : def.section,
            });

            markdownPages.push({
                route,
                title: content.title,
                description: content.description,
                url: loc,
                lang: locale,
                updated: lastmod,
                body: content.markdown,
            });
        }
    }

    const latest =
        sitemapEntries
            .map((e) => e.lastmod)
            .sort()
            .at(-1) ?? UPDATED;
    const enDict = messages('en');

    const feed: FeedChannel = {
        title: enDict['site.title'].format(),
        description: enDict['site.description'].format(),
        siteUrl: `${SITE_URL}/`,
        atomUrl: `${SITE_URL}/feed.xml`,
        jsonFeedUrl: `${SITE_URL}/feed.json`,
        authorName: 'Hussard Group',
        language: 'en',
        updated: latest,
        items: llmsPages
            .filter((p) => p.lang === 'en')
            .map((p) => ({
                id: p.url,
                url: p.url,
                title: p.title,
                summary: p.description,
                published: p.updated,
                updated: p.updated,
            })),
    };

    return {
        origin: SITE_URL,
        sitemapEntries,
        llms: {
            name: 'Hussard Group',
            summary: enDict['site.description'].format(),
            details: [
                `Headquarters: Paris, France`,
                `Subsidiaries: [Hussard AI](${HUSSARD_AI_URL}), [Hussard Manufacturing](${HUSSARD_MANUFACTURING_URL})`,
            ],
            pages: llmsPages,
        },
        feed,
        markdownPages,
    };
}
