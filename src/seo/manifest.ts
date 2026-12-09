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
    video,
    webpage,
    website,
} from '@sinstry-research/shared-ts/seo';
import type { EmitPlan, MarkdownArtifact } from '@sinstry-research/shared-ts/seo/build';
import { gitLastModified } from '@sinstry-research/shared-ts/seo/build';
import { messages, sectionKeys, UPDATED } from '../lib/content';
import {
    DEFAULT_LOCALE,
    EMAIL,
    LOCALES,
    type Locale,
    localizePath,
    SINSTRY_URL,
    SITE_URL,
} from '../lib/site';

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SINSTRY_ORG_ID = `${SINSTRY_URL}/#organization`;

export const OG_IMAGE = `${SITE_URL}/assets/rocket.webp`;
export const OG_IMAGE_WIDTH = 1536;
export const OG_IMAGE_HEIGHT = 1022;

export interface PageGraphInput {
    readonly canonicalUrl: string;
    readonly title: string;
    readonly description: string;
    readonly locale: Locale;
    readonly pageType?: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage' | undefined;
    readonly breadcrumbs?: readonly BreadcrumbEntry[] | undefined;
    readonly hasHeroVideo?: boolean | undefined;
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
                url: `${SITE_URL}/assets/logo.svg`,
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
            subIds: [SINSTRY_ORG_ID],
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

    if (input.hasHeroVideo) {
        nodes.push(
            video({
                id: `${input.canonicalUrl}#weld-video`,
                name: 'Hussard Group Industrial Engineering',
                description: dict['home.group.body'].format(),
                thumbnailUrl: `${SITE_URL}/assets/rocket.jpg`,
                contentUrl: `${SITE_URL}/assets/weld.mp4`,
                uploadDate: UPDATED,
                publisherId: ORG_ID,
            }),
        );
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
        readonly hasVideo?: boolean | undefined;
    };
}

const ROUTES: readonly RouteDefinition[] = [
    {
        basePath: '/',
        sources: [
            'src/pages/[...locale]/index.astro',
            'src/lib/content.ts',
            'src/components/Hero.astro',
            'src/components/Group.astro',
        ],
        section: 'Overview',
        pageContent: (locale) => {
            const d = messages(locale);
            const title = d['site.title'].format();
            const description = d['site.description'].format();
            const markdown = [
                `# ${d['home.hero.title'].format()}`,
                '',
                d['home.hero.subtitle'].format(),
                '',
                d['home.scene.text'].format(),
                '',
                `## ${d['home.group.title'].format()}`,
                '',
                d['home.group.body'].format(),
                '',
                `### ${d['home.group.subsidiary.name'].format()} - ${d['home.group.subsidiary.role'].format()}`,
                '',
                d['home.group.subsidiary.description'].format(),
                '',
                `- [${d['home.group.subsidiary.action'].format()}](${SINSTRY_URL})`,
            ].join('\n');
            return { title, description, markdown, hasVideo: true };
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
export function buildEmitPlan(cwd: string): EmitPlan {
    const sitemapEntries: SitemapEntry[] = [];
    const llmsPages: LlmsPage[] = [];
    const markdownPages: MarkdownArtifact[] = [];

    for (const def of ROUTES) {
        const lastmod = gitLastModified(cwd, def.sources);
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
                ...(content.hasVideo
                    ? {
                          videos: [
                              {
                                  thumbnailLoc: `${SITE_URL}/assets/rocket.jpg`,
                                  title: content.title,
                                  description: content.description,
                                  contentLoc: `${SITE_URL}/assets/weld.mp4`,
                                  publicationDate: UPDATED,
                              },
                          ],
                      }
                    : {}),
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
            details: [`Headquarters: Paris, France`, `Subsidiaries: [SINSTRY](${SINSTRY_URL})`],
            pages: llmsPages,
        },
        feed,
        markdownPages,
    };
}
