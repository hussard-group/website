import { assertKeyParity, compileMessages } from '@hussard-group/design/text';
import { EMAIL } from './site';

const en = {
  'site.title': 'Hussard',
  'site.description': 'Hussard - A development group for a species that refuses to stop evolving.',
  'nav.home': 'Hussard',
  'footer.copyright': '{$year :number useGrouping=false} Hussard Group',
  'footer.contact': 'Contact',
  'footer.legal': 'Legal Notice',
  'footer.privacy': 'Privacy',
  'footer.terms': 'Terms',
  'home.hero.title': 'To be human is to evolve.',
  'home.hero.subtitle': 'The only species that builds its own future.',
  'home.hero.next': 'Next section',
  'home.scene.text': 'For 300,000 years, being human meant a single thing: to {#em}evolve{/em}. We made fire. We forged tools. We crossed oceans on wood and instinct. We split the atom. We left the planet. Adaptation was never a choice. It was our {#em}nature{/em}.',
  'home.zoom.word': 'HUSSARD',
  'home.cta.title': 'Which species are you?',
  'home.cta.action': 'Join Us',
  'legal.updated': 'Last updated: {$date :datetime dateStyle=long}',
  'legal.pageTitle': 'Legal Notice - Hussard',
  'legal.title': 'Legal Notice',
  'legal.publisher.title': 'Publisher',
  'legal.publisher.content': 'This website is published by Hussard Group. Headquarters: Paris, France. Contact: {$email}',
  'legal.director.title': 'Publication Director',
  'legal.director.content': 'Hussard Group',
  'legal.hosting.title': 'Hosting',
  'legal.hosting.content': 'This site is hosted by GitHub Pages (GitHub, Inc.). 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, United States',
  'legal.property.title': 'Intellectual Property',
  'legal.property.content': 'All content on this site, including but not limited to text, graphics, logos, images, and software, is the property of Hussard Group and is protected by French and international intellectual property laws. Any reproduction, distribution, or use without prior written permission is strictly prohibited.',
  'privacy.pageTitle': 'Privacy Policy - Hussard',
  'privacy.title': 'Privacy Policy',
  'privacy.controller.title': '1. Data Controller',
  'privacy.controller.content': 'The data controller is Hussard Group, contactable at {$email}.',
  'privacy.collect.title': '2. Data We Collect',
  'privacy.collect.content': 'We do not collect personal data automatically when you browse this site. We only process personal data that you voluntarily provide to us when you contact us by email.',
  'privacy.purpose.title': '3. Purpose of Processing',
  'privacy.purpose.content': 'Your data is used solely to respond to your contact requests and to maintain our professional relationship.',
  'privacy.basis.title': '4. Legal Basis',
  'privacy.basis.content': 'The processing is based on your consent, expressed by contacting us, and on our legitimate interest in responding to your requests.',
  'privacy.retention.title': '5. Data Retention',
  'privacy.retention.content': 'We retain your data for the duration necessary to process your request, and for a maximum of three years from our last contact, unless otherwise required by law.',
  'privacy.rights.title': '6. Your Rights',
  'privacy.rights.content': 'Under the GDPR, you have the right to access, rectify, erase, restrict processing, and port your data. You also have the right to object to processing and to lodge a complaint with the CNIL (French data protection authority).',
  'privacy.cookies.title': '7. Cookies',
  'privacy.cookies.content': 'This site does not use cookies or similar tracking technologies.',
  'privacy.third.title': '8. Third Parties',
  'privacy.third.content': 'We do not share your data with third parties. Your emails are processed through ProtonMail, which ensures end-to-end encryption.',
  'terms.pageTitle': 'Terms of Service - Hussard',
  'terms.title': 'Terms of Service',
  'terms.accept.title': '1. Acceptance of Terms',
  'terms.accept.content': 'By accessing and using this website, you accept and agree to be bound by these Terms of Service. If you do not agree, please do not use this site.',
  'terms.use.title': '2. Use of the Site',
  'terms.use.content': 'This site is intended for informational purposes only. You may not use this site for any unlawful purpose or in any way that could damage, disable, or overburden our servers or networks.',
  'terms.property.title': '3. Intellectual Property',
  'terms.property.content': 'All content, trademarks, and logos displayed on this site are the property of Hussard Group or their respective owners. Nothing on this site should be construed as granting any license or right to use any intellectual property without our express written permission.',
  'terms.disclaimer.title': '4. Disclaimer',
  'terms.disclaimer.content': "This site and its content are provided 'as is' without any warranties of any kind, either express or implied. We do not guarantee that the site will be error-free, uninterrupted, or free of viruses.",
  'terms.liability.title': '5. Limitation of Liability',
  'terms.liability.content': 'To the fullest extent permitted by law, Hussard Group shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of this site.',
  'terms.law.title': '6. Governing Law',
  'terms.law.content': 'These terms are governed by the laws of France. Any dispute arising from these terms shall be subject to the exclusive jurisdiction of the courts of Paris, France.',
  'terms.changes.title': '7. Changes to Terms',
  'terms.changes.content': 'We reserve the right to modify these terms at any time. Your continued use of the site after any changes indicates your acceptance of the modified terms.',
  'terms.contact.title': '8. Contact',
  'terms.contact.content': 'For any questions regarding these Terms of Service, please contact us at {$email}.',
} as const;

export const locales = { en } as const;
export type Locale = keyof typeof locales;
export type MessageKey = keyof typeof en;

assertKeyParity(locales);

export function messages(locale: Locale = 'en') {
  return compileMessages(locales[locale], locale);
}

export const content = messages();

export const UPDATED = '2026-06-16T00:00:00Z';
export const YEAR = 2026;

export function sectionKeys(prefix: string, names: readonly string[]) {
  return names.map((name) => ({
    title: content[`${prefix}.${name}.title` as MessageKey].format(),
    body: content[`${prefix}.${name}.content` as MessageKey].format({ email: EMAIL }),
  }));
}

export const legalSections = sectionKeys('legal', ['publisher', 'director', 'hosting', 'property']);
export const privacySections = sectionKeys('privacy', ['controller', 'collect', 'purpose', 'basis', 'retention', 'rights', 'cookies', 'third']);
export const termsSections = sectionKeys('terms', ['accept', 'use', 'property', 'disclaimer', 'liability', 'law', 'changes', 'contact']);
