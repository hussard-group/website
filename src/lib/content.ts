import { assertKeyParity, compileMessages } from '@hussard-group/design/text';
import { EMAIL, type Locale } from './site';

const en = {
    'site.title': 'Hussard Group - Autonomous Systems & AI Holding',
    'site.description':
        'Hussard Group builds sovereign artificial intelligence, computer vision, and perception systems from Paris, including Hussard AI.',
    'nav.home': 'Hussard',
    'nav.subsidiary': 'Hussard AI',
    'nav.manufacturing': 'Hussard Manufacturing',
    'nav.language': 'Select language',
    'nav.join': 'Join us',
    'nav.homeLabel': 'Hussard Group home',
    'nav.primary': 'Primary',
    'nav.open': 'Open menu',
    'nav.close': 'Close menu',
    'nav.mobile': 'Navigation',
    'footer.copyright': '{$year :number useGrouping=false} Hussard Group',
    'footer.contact': 'Contact',
    'footer.subsidiary': 'Hussard AI',
    'footer.manufacturing': 'Hussard Manufacturing',
    'footer.legal': 'Legal Notice',
    'footer.privacy': 'Privacy',
    'footer.terms': 'Terms',
    'home.hero.eyebrow': 'Boldness & Speed',
    'home.hero.title': 'Humankind, the only species that builds its own future.',
    'home.hero.alt': 'Rider on a rearing horse atop a grassy ridge beneath hazy mountains',
    'home.hero.action': 'Join us',
    'home.manifesto.eyebrow': 'Manifesto',
    'home.manifesto.lede': 'Legacy is a direction, not a monument',
    'home.manifesto.law.title': 'The law',
    'home.manifesto.law.body1':
        'The universe has no plan. Life has one: to continue. It advances through trial, rupture and new tools. Those who refuse the tool disappear. Those who adopt it change the world.',
    'home.manifesto.law.body2':
        'For 300,000 years, humanity has done one thing: transform the world through technology. Fire. Stone. Writing. The machine. Computation. Each time, a minority understood before the others. It took the risk. It opened the way. The rest followed, or disappeared.',
    'home.manifesto.first.title': 'The first',
    'home.manifesto.first.body1':
        'Hussard is the name we give to that minority. Not a rank. Not a uniform. A way of facing the unknown: to leave first, to see first, to risk first. Speed is not an escape. It is an advance.',
    'home.manifesto.first.body2':
        'In 1804, the Hussard was a rider. In 1950, he was a writer. Today, he is an engineer. The horse has changed. The function remains: to take the new power and ride it before the others.',
    'home.manifesto.fire.title': 'The new fire',
    'home.manifesto.fire.body1':
        'The new power is artificial intelligence, perception, autonomy. It does not replace us. It extends us. It gives us eyes, hands, memory and a speed we have never had. The question is not whether it will come. It is already here. The question is who will design it, and according to which values.',
    'home.manifesto.fire.body2':
        'Our answer is simple: those who dare. Those who refuse resignation. Those who believe greatness is not a word from the past but a demand of the present.',
    'home.manifesto.trace.title': 'The trace',
    'home.manifesto.trace.body1':
        'The trace we want to leave is not a monument. It is an idea: never give up, keep dreaming, keep daring. A generation that refuses resignation can change the world. A generation that accepts mediocrity disappears without a sound.',
    'home.manifesto.trace.body2':
        'Humanity stands at a threshold. Behind it, 300,000 years of adaptation. Ahead, a planet to federate, a space to open, an intelligence to welcome. That threshold will not be crossed by those who wait. It will be crossed by those who leave first.',
    'home.definition.eyebrow': 'The name',
    'home.definition.rider.era': '1804',
    'home.definition.rider.title': 'Rider of speed.',
    'home.definition.rider.body':
        'He leaves first, sees first, risks first. His glory is not to survive. It is to count.',
    'home.definition.writer.era': '1950',
    'home.definition.writer.title': 'Writer of insolence.',
    'home.definition.writer.body':
        'He prefers style to doctrine, freedom to the spirit of seriousness, fidelity to the morality of the age. He does not write to be right. He writes to remain free.',
    'home.definition.engineer.era': 'Today',
    'home.definition.engineer.title': 'Engineer of the new power.',
    'home.definition.engineer.body':
        'He does not merely use the new fire. He forges it. He designs the systems that see, decide and act before the others.',
    'home.enemy.eyebrow': 'The enemy',
    'home.enemy.title': 'Resignation',
    'home.enemy.body1':
        'Our enemy is not a nation. It is not an ideology. It is not even a competitor. Our enemy is more intimate and more universal: resignation.',
    'home.enemy.body2':
        'Resignation is not laziness. It is a metaphysical decision. It is the belief that the future is already written, that the great things have already been done, that the best that remains is to manage what exists.',
    'home.enemy.body3':
        'It takes respectable forms. Caution. The precautionary principle. The committee. The career. Comfort. The fear of being wrong. The fear of displeasing. The fear of losing.',
    'home.enemy.body4':
        'It produces a world in its own image: a museum Europe, institutions that administer decline, a generation that has learned to aim lower so as not to be disappointed.',
    'home.enemy.body5':
        'We refuse that world. Not out of nostalgia for a past that never existed. Out of fidelity to an idea of greatness that belongs to no era.',
    'home.ai.eyebrow': 'Hussard AI',
    'home.ai.title': 'Sovereign intelligence',
    'home.ai.body1':
        'Autonomous intelligence and applied computer vision for critical environments.',
    'home.ai.body2':
        'Argus watches perimeters in real time. Demeter reads the fields. Edge cameras, Gaussian Splatting and satellite analytics turn raw signal into decisions, on site and under our control.',
    'home.ai.action': 'Explore Hussard AI',
    'home.manufacturing.eyebrow': 'Hussard Manufacturing',
    'home.manufacturing.title': 'Precision, built in Europe',
    'home.manufacturing.body1':
        'Precision components and integrated systems for defense, aerospace, energy and research programmes.',
    'home.manufacturing.body2':
        'Five-axis machining, metal additive manufacturing, composite structures, clean-room integration and metrology under one chain of custody, from the first sketch to delivery.',
    'home.manufacturing.action': 'Explore Hussard Manufacturing',
    'home.cta.title': 'Which species are you?',
    'home.cta.action': 'Join us',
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
        'Hussard Group conçoit depuis Paris des systèmes d’intelligence artificielle souverains et de vision, dont Hussard AI.',
    'nav.home': 'Hussard',
    'nav.subsidiary': 'Hussard AI',
    'nav.manufacturing': 'Hussard Manufacturing',
    'nav.language': 'Changer de langue',
    'nav.join': 'Nous rejoindre',
    'nav.homeLabel': 'Accueil Hussard Group',
    'nav.primary': 'Principale',
    'nav.open': 'Ouvrir le menu',
    'nav.close': 'Fermer le menu',
    'nav.mobile': 'Navigation',
    'footer.copyright': '{$year :number useGrouping=false} Hussard Group',
    'footer.contact': 'Contact',
    'footer.subsidiary': 'Hussard AI',
    'footer.manufacturing': 'Hussard Manufacturing',
    'footer.legal': 'Mentions légales',
    'footer.privacy': 'Confidentialité',
    'footer.terms': 'Conditions',
    'home.hero.eyebrow': 'Boldness & Speed',
    'home.hero.title': 'L’humanité, la seule espèce qui construit son propre avenir.',
    'home.hero.alt':
        'Cavalier sur un cheval cabré au sommet d’une crête herbeuse, sous des montagnes brumeuses',
    'home.hero.action': 'Nous rejoindre',
    'home.manifesto.eyebrow': 'Manifeste',
    'home.manifesto.lede': 'L’héritage est une direction, pas un monument',
    'home.manifesto.law.title': 'La loi',
    'home.manifesto.law.body1':
        'L’univers n’a pas de projet. La vie en a un\u00A0: continuer. Elle avance par essais, par ruptures, par outils nouveaux. Ceux qui refusent l’outil disparaissent. Ceux qui l’adoptent changent le monde.',
    'home.manifesto.law.body2':
        'Pendant 300 000 ans, l’humanité n’a fait qu’une chose\u00A0: transformer le monde par la technique. Le feu. La pierre. L’écriture. La machine. Le calcul. Chaque fois, une minorité a compris avant les autres. Elle a pris le risque. Elle a ouvert la voie. Le reste a suivi, ou a disparu.',
    'home.manifesto.first.title': 'Le premier',
    'home.manifesto.first.body1':
        'Le hussard est le nom de cette minorité. Pas un grade. Pas un uniforme. Une manière de se tenir devant l’inconnu\u00A0: partir le premier, voir le premier, risquer le premier. La vitesse n’est pas une fuite. C’est une avance.',
    'home.manifesto.first.body2':
        'En 1804, le hussard était un cavalier. En 1950, il était un écrivain. Aujourd’hui, il est un ingénieur. Le cheval a changé, la fonction est restée\u00A0: prendre la puissance nouvelle et la conduire avant les autres.',
    'home.manifesto.fire.title': 'Le nouveau feu',
    'home.manifesto.fire.body1':
        'La puissance nouvelle s’appelle intelligence artificielle, perception, autonomie. Elle ne remplace pas l’humain. Elle l’étend. Elle lui donne des yeux, des mains, une mémoire et une vitesse qu’il n’a jamais eues. La question n’est pas de savoir si elle viendra. Elle est déjà là. La question est de savoir qui la concevra, et selon quelles valeurs.',
    'home.manifesto.fire.body2':
        'Notre réponse est simple\u00A0: ceux qui osent. Ceux qui refusent la résignation. Ceux qui croient que la grandeur n’est pas un mot du passé, mais une exigence du présent.',
    'home.manifesto.trace.title': 'La trace',
    'home.manifesto.trace.body1':
        'La trace que nous voulons laisser n’est pas un monument. C’est une idée\u00A0: ne jamais abandonner, continuer de rêver, continuer d’oser. Une génération qui refuse de se résigner peut changer le monde. Une génération qui accepte la médiocrité disparaît sans bruit.',
    'home.manifesto.trace.body2':
        'L’humanité est à un seuil. Derrière elle, 300 000 ans d’adaptation. Devant elle, une planète à fédérer, un espace à ouvrir, une intelligence à accueillir. Ce seuil ne sera pas franchi par ceux qui attendent. Il sera franchi par ceux qui partent les premiers.',
    'home.definition.eyebrow': 'Le nom',
    'home.definition.rider.era': '1804',
    'home.definition.rider.title': 'Cavalier de la vitesse.',
    'home.definition.rider.body':
        'Il part le premier, voit le premier, risque le premier. Sa gloire n’est pas de survivre. Elle est de compter.',
    'home.definition.writer.era': '1950',
    'home.definition.writer.title': 'Écrivain de l’insolence.',
    'home.definition.writer.body':
        'Il préfère le style à la doctrine, la liberté à l’esprit de sérieux, la tenue à la morale du temps. Il n’écrit pas pour avoir raison. Il écrit pour rester libre.',
    'home.definition.engineer.era': 'Aujourd’hui',
    'home.definition.engineer.title': 'Ingénieur de la nouvelle puissance.',
    'home.definition.engineer.body':
        'Il ne se contente pas d’utiliser le nouveau feu. Il le forge. Il conçoit les systèmes qui voient, décident et agissent avant les autres.',
    'home.enemy.eyebrow': 'L’ennemi',
    'home.enemy.title': 'La résignation',
    'home.enemy.body1':
        'Notre ennemi n’est pas une nation. Ce n’est pas une idéologie. Ce n’est même pas un concurrent. Notre ennemi est plus intime et plus universel\u00A0: la résignation.',
    'home.enemy.body2':
        'La résignation n’est pas la paresse. C’est une décision métaphysique. C’est croire que l’avenir est déjà écrit, que les grandes choses ont déjà été faites, que le mieux qui reste est de gérer ce qui existe.',
    'home.enemy.body3':
        'Elle prend des formes respectables. La prudence. Le principe de précaution. Le comité. La carrière. Le confort. La peur de se tromper. La peur de déplaire. La peur de perdre.',
    'home.enemy.body4':
        'Elle produit un monde à son image\u00A0: une Europe musée, des institutions qui administrent le déclin, une génération qui a appris à viser moins haut pour ne pas être déçue.',
    'home.enemy.body5':
        'Nous refusons ce monde. Pas par nostalgie d’un passé qui n’a jamais existé. Par fidélité à une idée de la grandeur qui n’a pas d’époque.',
    'home.ai.eyebrow': 'Hussard AI',
    'home.ai.title': 'L’intelligence souveraine',
    'home.ai.body1':
        'De l’intelligence autonome et de la vision par ordinateur appliquée pour les environnements critiques.',
    'home.ai.body2':
        'Argus surveille les périmètres en temps réel. Demeter lit les champs. Caméras embarquées, Gaussian Splatting et analyse satellitaire transforment le signal brut en décisions, sur le terrain et sous notre contrôle.',
    'home.ai.action': 'Découvrir Hussard AI',
    'home.manufacturing.eyebrow': 'Hussard Manufacturing',
    'home.manufacturing.title': 'La précision, construite en Europe',
    'home.manufacturing.body1':
        'Des composants de précision et des systèmes intégrés pour les programmes de défense, d’aérospatiale, d’énergie et de recherche.',
    'home.manufacturing.body2':
        'Usinage cinq axes, fabrication additive métallique, structures composites, intégration en salle blanche et métrologie sous une seule chaîne de traçabilité, du premier croquis à la livraison.',
    'home.manufacturing.action': 'Découvrir Hussard Manufacturing',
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
