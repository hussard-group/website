import { assertKeyParity, compileMessages } from '@hussard-group/design/text';
import { EMAIL, type Locale } from './site';

const en = {
    'site.title': 'Hussard Group - Autonomous Systems & AI Holding',
    'site.description':
        'Hussard Group builds sovereign artificial intelligence, computer vision, and perception systems from Paris, including SINSTRY.',
    'nav.home': 'Hussard',
    'nav.vision': 'Vision',
    'nav.group': 'Group',
    'nav.subsidiary': 'SINSTRY',
    'nav.join': 'Join us',
    'nav.homeLabel': 'Hussard Group home',
    'nav.primary': 'Primary',
    'nav.open': 'Open menu',
    'nav.close': 'Close menu',
    'nav.mobile': 'Navigation',
    'footer.copyright': '{$year :number useGrouping=false} Hussard Group',
    'footer.contact': 'Contact',
    'footer.subsidiary': 'SINSTRY',
    'footer.legal': 'Legal Notice',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'footer.language': 'Français',
    'home.hero.eyebrow': 'Hussard Group',
    'home.hero.title': 'To be human is to evolve.',
    'home.hero.subtitle': 'The only species that builds its own future.',
    'home.hero.alt': 'Rider on a rearing horse atop a grassy ridge beneath hazy mountains',
    'home.scene.text':
        'For 300,000 years, being human meant a single thing: to {#em}evolve{/em}. We made fire. We forged tools. We crossed oceans on wood and instinct. We split the atom. We left the planet. Adaptation was never a choice. It was our {#em}nature{/em}.',
    'home.zoom.word': 'HUSSARD',
    'home.group.title': 'What Hussard Group builds',
    'home.group.body':
        'Headquartered in Paris, Hussard Group develops autonomous intelligence, physical perception hardware, and applied machine learning ventures engineered for critical environments.',
    'home.group.subsidiary.name': 'SINSTRY',
    'home.group.subsidiary.role': 'Autonomous Intelligence & Applied Computer Vision',
    'home.group.subsidiary.description':
        'Engineers real-time perimeter surveillance (Argus), agricultural vision (Demeter), edge optical cameras, Gaussian Splatting, and satellite analytics.',
    'home.group.subsidiary.action': 'Explore SINSTRY',
    'home.cta.title': 'Which species are you?',
    'home.cta.action': 'Join Us',
    'notFound.pageTitle': 'Page Not Found - Hussard Group',
    'notFound.description': 'The requested page on Hussard Group could not be found.',
    'notFound.title': 'Page not found',
    'notFound.body': 'The page you requested has moved or does not exist.',
    'notFound.action': 'Return home',
    'legal.updated': 'Last updated: {$date :datetime dateStyle=long}',
    'legal.pageTitle': 'Legal Notice - Hussard Group',
    'legal.description':
        'Corporate publisher details, Paris headquarters, Cloudflare hosting, and intellectual property notice for Hussard Group.',
    'legal.title': 'Legal Notice',
    'legal.publisher.title': 'Publisher',
    'legal.publisher.content':
        'This website is published by Hussard Group. Headquarters: Paris, France. Contact: {$email}',
    'legal.director.title': 'Publication Director',
    'legal.director.content': 'Hussard Group',
    'legal.hosting.title': 'Hosting',
    'legal.hosting.content':
        'This site is hosted on Cloudflare Workers (Cloudflare, Inc.). 101 Townsend St, San Francisco, CA 94107, United States.',
    'legal.property.title': 'Intellectual Property',
    'legal.property.content':
        'All content on this site, including but not limited to text, graphics, logos, images, and software, is the property of Hussard Group and is protected by French and international intellectual property laws. Any reproduction, distribution, or use without prior written permission is strictly prohibited.',
    'privacy.pageTitle': 'Privacy Policy - Hussard Group',
    'privacy.description':
        'GDPR data protection policy for Hussard Group: zero tracking cookies, encrypted contact handling, and user rights in France.',
    'privacy.title': 'Privacy Policy',
    'privacy.controller.title': '1. Data Controller',
    'privacy.controller.content': 'The data controller is Hussard Group, contactable at {$email}.',
    'privacy.collect.title': '2. Data We Collect',
    'privacy.collect.content':
        'We do not collect personal data automatically when you browse this site. We only process personal data that you voluntarily provide to us when you contact us by email.',
    'privacy.purpose.title': '3. Purpose of Processing',
    'privacy.purpose.content':
        'Your data is used solely to respond to your contact requests and to maintain our professional relationship.',
    'privacy.basis.title': '4. Legal Basis',
    'privacy.basis.content':
        'The processing is based on your consent, expressed by contacting us, and on our legitimate interest in responding to your requests.',
    'privacy.retention.title': '5. Data Retention',
    'privacy.retention.content':
        'We retain your data for the duration necessary to process your request, and for a maximum of three years from our last contact, unless otherwise required by law.',
    'privacy.rights.title': '6. Your Rights',
    'privacy.rights.content':
        'Under the GDPR, you have the right to access, rectify, erase, restrict processing, and port your data. You also have the right to object to processing and to lodge a complaint with the CNIL (French data protection authority).',
    'privacy.cookies.title': '7. Cookies',
    'privacy.cookies.content': 'This site does not use cookies or similar tracking technologies.',
    'privacy.third.title': '8. Third Parties',
    'privacy.third.content':
        'We do not share your data with third parties. Your emails are processed through ProtonMail, which ensures end-to-end encryption.',
    'terms.pageTitle': 'Terms of Service - Hussard Group',
    'terms.description':
        'Terms governing access to hussard.group, intellectual property, liability limits, and exclusive jurisdiction in Paris, France.',
    'terms.title': 'Terms of Service',
    'terms.accept.title': '1. Acceptance of Terms',
    'terms.accept.content':
        'By accessing and using this website, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use this site.',
    'terms.use.title': '2. Use of the Site',
    'terms.use.content':
        'This site is intended for informational purposes only. You may not use this site for any unlawful purpose or in any way that could damage, disable, or overburden our servers or networks.',
    'terms.property.title': '3. Intellectual Property',
    'terms.property.content':
        'All content, trademarks, and logos displayed on this site are the property of Hussard Group or their respective owners. Nothing on this site should be construed as granting any license or right to use any intellectual property without our express written permission.',
    'terms.disclaimer.title': '4. Disclaimer',
    'terms.disclaimer.content':
        "This site and its content are provided 'as is' without any warranties of any kind, either express or implied. We do not guarantee that the site will be error-free, uninterrupted, or free of viruses.",
    'terms.liability.title': '5. Limitation of Liability',
    'terms.liability.content':
        'To the fullest extent permitted by law, Hussard Group shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of this site.',
    'terms.law.title': '6. Governing Law',
    'terms.law.content':
        'These terms are governed by the laws of France. Any dispute arising from these terms shall be subject to the exclusive jurisdiction of the courts of Paris, France.',
    'terms.changes.title': '7. Changes to Terms',
    'terms.changes.content':
        'We reserve the right to modify these terms at any time. Your continued use of the site after any changes indicates your acceptance of the modified terms.',
    'terms.contact.title': '8. Contact',
    'terms.contact.content':
        'For any questions regarding these Terms of Service, please contact us at {$email}.',
} as const;

const fr: Record<keyof typeof en, string> = {
    'site.title': 'Hussard Group - Holding Systèmes Autonomes & IA',
    'site.description':
        'Hussard Group conçoit depuis Paris des systèmes d’intelligence artificielle souverains et de vision, dont SINSTRY.',
    'nav.home': 'Hussard',
    'nav.vision': 'Vision',
    'nav.group': 'Groupe',
    'nav.subsidiary': 'SINSTRY',
    'nav.join': 'Nous rejoindre',
    'nav.homeLabel': 'Accueil Hussard Group',
    'nav.primary': 'Principale',
    'nav.open': 'Ouvrir le menu',
    'nav.close': 'Fermer le menu',
    'nav.mobile': 'Navigation',
    'footer.copyright': '{$year :number useGrouping=false} Hussard Group',
    'footer.contact': 'Contact',
    'footer.subsidiary': 'SINSTRY',
    'footer.legal': 'Mentions légales',
    'footer.privacy': 'Confidentialité',
    'footer.terms': 'Conditions',
    'footer.language': 'English',
    'home.hero.eyebrow': 'Hussard Group',
    'home.hero.title': 'Être humain, c’est évoluer.',
    'home.hero.subtitle': 'La seule espèce qui construit son propre avenir.',
    'home.hero.alt':
        'Cavalier sur un cheval cabré au sommet d’une crête herbeuse, sous des montagnes brumeuses',
    'home.scene.text':
        'Depuis 300 000 ans, être humain signifie une seule chose\u00A0: {#em}évoluer{/em}. Nous avons maîtrisé le feu. Forgé des outils. Traversé les océans sur du bois et notre instinct. Fendu l’atome. Quitté la planète. L’adaptation n’a jamais été un choix. C’était notre {#em}nature{/em}.',
    'home.zoom.word': 'HUSSARD',
    'home.group.title': 'Ce que construit Hussard Group',
    'home.group.body':
        'Basé à Paris, Hussard Group développe des systèmes d’intelligence autonome, du matériel de perception physique et des technologies industrielles dédiées aux environnements critiques.',
    'home.group.subsidiary.name': 'SINSTRY',
    'home.group.subsidiary.role': 'Intelligence Autonome & Vision par Ordinateur Appliquée',
    'home.group.subsidiary.description':
        'Développe la plateforme de surveillance autonome Argus, l’analyse agricole Demeter, des caméras optiques embarquées, le Gaussian Splatting et l’imagerie satellitaire.',
    'home.group.subsidiary.action': 'Découvrir SINSTRY',
    'home.cta.title': 'Quelle espèce êtes-vous\u00A0?',
    'home.cta.action': 'Nous rejoindre',
    'notFound.pageTitle': 'Page introuvable - Hussard Group',
    'notFound.description': 'La page demandée sur Hussard Group est introuvable.',
    'notFound.title': 'Page introuvable',
    'notFound.body': 'La page demandée a été déplacée ou n’existe pas.',
    'notFound.action': 'Retour à l’accueil',
    'legal.updated': 'Dernière mise à jour\u00A0: {$date :datetime dateStyle=long}',
    'legal.pageTitle': 'Mentions légales - Hussard Group',
    'legal.description':
        'Informations légales de l’éditeur Hussard Group à Paris, hébergement Cloudflare Workers et propriété intellectuelle.',
    'legal.title': 'Mentions légales',
    'legal.publisher.title': 'Éditeur',
    'legal.publisher.content':
        'Ce site est édité par Hussard Group. Siège social\u00A0: Paris, France. Contact\u00A0: {$email}',
    'legal.director.title': 'Directeur de publication',
    'legal.director.content': 'Hussard Group',
    'legal.hosting.title': 'Hébergement',
    'legal.hosting.content':
        'Ce site est hébergé sur Cloudflare Workers (Cloudflare, Inc.). 101 Townsend St, San Francisco, CA 94107, États-Unis.',
    'legal.property.title': 'Propriété intellectuelle',
    'legal.property.content':
        'L’ensemble des contenus présents sur ce site, incluant textes, graphismes, logos, images et logiciels, est la propriété de Hussard Group et est protégé par les lois françaises et internationales relatives à la propriété intellectuelle.',
    'privacy.pageTitle': 'Politique de confidentialité - Hussard Group',
    'privacy.description':
        'Politique RGPD de Hussard Group\u00A0: aucun cookie traceur, échanges chiffrés et exercice de vos droits auprès de la CNIL.',
    'privacy.title': 'Politique de confidentialité',
    'privacy.controller.title': '1. Responsable du traitement',
    'privacy.controller.content':
        'Le responsable du traitement est Hussard Group, joignable à l’adresse {$email}.',
    'privacy.collect.title': '2. Données collectées',
    'privacy.collect.content':
        'Aucune donnée personnelle n’est collectée automatiquement lors de votre navigation. Nous traitons uniquement les données transmises volontairement par courrier électronique.',
    'privacy.purpose.title': '3. Finalité du traitement',
    'privacy.purpose.content':
        'Vos données servent exclusivement à répondre à vos demandes de contact et à assurer le suivi de nos échanges professionnels.',
    'privacy.basis.title': '4. Base légale',
    'privacy.basis.content':
        'Le traitement repose sur votre consentement lors de votre prise de contact et sur notre intérêt légitime à y répondre.',
    'privacy.retention.title': '5. Durée de conservation',
    'privacy.retention.content':
        'Vos données sont conservées le temps nécessaire au traitement de votre demande, et au maximum trois ans après le dernier contact.',
    'privacy.rights.title': '6. Vos droits',
    'privacy.rights.content':
        'Conformément au RGPD, vous disposez des droits d’accès, de rectification, d’effacement, de limitation, de portabilité et d’opposition, ainsi que du droit d’introduire une réclamation auprès de la CNIL.',
    'privacy.cookies.title': '7. Cookies',
    'privacy.cookies.content':
        'Ce site n’utilise aucun cookie ni technologie de suivi équivalente.',
    'privacy.third.title': '8. Tiers',
    'privacy.third.content':
        'Nous ne partageons aucune donnée avec des tiers. Vos courriels transitent par ProtonMail avec chiffrement de bout en bout.',
    'terms.pageTitle': 'Conditions d’utilisation - Hussard Group',
    'terms.description':
        'Conditions régissant l’accès au site hussard.group, la propriété intellectuelle, la responsabilité et la juridiction de Paris.',
    'terms.title': 'Conditions d’utilisation',
    'terms.accept.title': '1. Acceptation des conditions',
    'terms.accept.content':
        'En accédant à ce site web, vous acceptez les présentes conditions d’utilisation dans leur intégralité.',
    'terms.use.title': '2. Utilisation du site',
    'terms.use.content':
        'Ce site est fourni à titre purement informatif. Toute utilisation illicite ou portant atteinte à l’intégrité de nos serveurs et réseaux est strictement interdite.',
    'terms.property.title': '3. Propriété intellectuelle',
    'terms.property.content':
        'Toutes les marques, logos et contenus affichés demeurent la propriété exclusive de Hussard Group ou de leurs titulaires respectifs.',
    'terms.disclaimer.title': '4. Avertissement',
    'terms.disclaimer.content':
        'Ce site et son contenu sont fournis en l’état sans garantie d’aucune sorte quant à l’absence d’erreur ou d’interruption.',
    'terms.liability.title': '5. Limitation de responsabilité',
    'terms.liability.content':
        'Dans les limites autorisées par la loi, Hussard Group décline toute responsabilité pour tout dommage indirect résultant de l’utilisation de ce site.',
    'terms.law.title': '6. Droit applicable',
    'terms.law.content':
        'Les présentes conditions sont régies par le droit français. Tout litige relève de la compétence exclusive des tribunaux de Paris, France.',
    'terms.changes.title': '7. Modifications',
    'terms.changes.content':
        'Nous nous réservons le droit de modifier ces conditions à tout moment. La poursuite de la navigation vaut acceptation.',
    'terms.contact.title': '8. Contact',
    'terms.contact.content':
        'Pour toute question relative aux présentes conditions, contactez-nous à {$email}.',
};

export const locales = { en, fr } as const;
export type MessageKey = keyof typeof en;

assertKeyParity(locales);

export function messages(locale: Locale = 'en') {
    return compileMessages(locales[locale], locale);
}

export const content = messages();

export const UPDATED = '2026-12-09T00:00:00Z';
export const YEAR = 2026;

export function sectionKeys(
    locale: Locale,
    prefix: string,
    names: readonly string[],
): { title: string; body: string }[] {
    const dict = messages(locale);
    return names.map((name) => ({
        title: dict[`${prefix}.${name}.title` as MessageKey].format(),
        body: dict[`${prefix}.${name}.content` as MessageKey].format({ email: EMAIL }),
    }));
}
