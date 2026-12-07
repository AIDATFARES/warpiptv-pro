import { site, facts } from '@/config/site';

/**
 * Legal pages: drafts that describe how this website really works (no accounts,
 * no tracking cookies, no payments on the site; forms only prepare a WhatsApp message).
 * Bracketed placeholders mark details the operator still has to supply.
 */
export const legalReviewed = false;
export const legalUpdated = '2026-12-07';

const domain = site.url.replace('https://', '');
const operator = site.legalName ? `${site.legalName} (“WarpIPTV”, “we”, “us”)` : 'WarpIPTV (“we”, “us”)';
const emailLine = site.contact.email ? ` or by email at ${site.contact.email}` : '';
const placeholder = (what) => `[${what}, to be provided by the operator]`;

export const legalPages = {
  terms: {
    path: '/terms-of-service/',
    title: 'Terms of Service',
    seoTitle: 'WarpIPTV Terms of Service | Orders, Screens, Use',
    metaDescription: 'WarpIPTV terms of service in plain words: how orders and activation work, screen limits, household use, refunds and support, before you subscribe.',
    description: 'The rules that apply to using this website and buying a WarpIPTV plan.',
    sections: [
      { h: '1. Who these terms apply to', p: [`These terms apply to every visitor of ${domain} and to each subscription provided by ${operator}. Placing an order means you accept them.`, `Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. The service', p: ['WarpIPTV provides access to an internet television service. After your order is confirmed we send login details, which you enter in a compatible player app built by a third party. We do not make or control those apps.', 'The channel line-up and VOD library change over time. If one channel matters to you, ask the [team](/contact/) before paying, or request a [free trial](/free-trial/).'] },
      { h: '3. Orders and payment', p: ['You order by messaging us on WhatsApp, either directly or through the [pricing page](/pricing/) and the [order form](/order/), which only prepare that message. This website does not process payments.', facts.paymentMethods.length ? `Accepted payment methods: ${facts.paymentMethods.join(', ')}.` : 'The team lists the payment methods open to you in the chat when you order.'] },
      { h: '4. Screens and household use', p: ['Each plan allows a set number of screens to play at the same time. You may install the player on more devices, but only that many can stream together.', 'A login is for your own household. Sharing it outside your home, reselling it or publishing it is not allowed, and lines used that way may be suspended. Reselling is only possible through the official [reseller programme](/reseller/).'] },
      { h: '5. Acceptable use', p: ['Do not use the service for unlawful purposes, do not interfere with it, do not record or redistribute streams and do not get around its technical limits.'] },
      { h: '6. Refunds', p: ['Refund requests follow our [Refund Policy](/refund-policy/).'] },
      { h: '7. Availability', p: ['We work to keep the service running smoothly, but what you experience also depends on your internet connection, your device and third-party apps outside our control. We cannot promise uninterrupted access.'] },
      { h: '8. Copyright', p: ['We respect the owners of content. The way to raise a concern is described in our [DMCA & Copyright Policy](/dmca/).'] },
      { h: '9. Liability', p: ['To the extent the law permits, WarpIPTV is not liable for indirect or consequential loss resulting from use of the service. Your statutory consumer rights are not affected.'] },
      { h: '10. Changes', p: ['We may update these terms. The date at the top of this page shows the current version.'] },
      { h: '11. Governing law', p: [facts.jurisdiction ? `These terms are governed by the laws of ${facts.jurisdiction}.` : `Governing law: ${placeholder('Jurisdiction')}.`] },
      { h: '12. Contact', p: [`Questions about these terms? Reach us on [WhatsApp](/contact/)${emailLine}.`] },
    ],
  },

  privacy: {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    seoTitle: 'WarpIPTV Privacy Policy | Data We Keep and Why',
    metaDescription: 'WarpIPTV privacy policy: no accounts, no tracking cookies, forms that only open WhatsApp, the small amount of subscription data we hold and your rights.',
    description: 'What this website and the WarpIPTV team collect, why, and the choices you have.',
    sections: [
      { h: '1. Who is responsible', p: [`This policy explains how ${operator} handles personal data when you visit ${domain} or contact us. Operator: ${site.legalName || placeholder('Registered business name and address')}.`] },
      { h: '2. What the website collects', p: ['There are no customer accounts, and the site does not save what you type in forms. The [free trial](/free-trial/), [contact](/contact/) and [order](/order/) forms work inside your browser and open WhatsApp with a prepared message. Nothing leaves your device until you press send in WhatsApp.', 'Our hosting provider may process routine technical data such as the IP address, browser type and requested pages in order to deliver the site securely.'] },
      { h: '3. Cookies and browser storage', p: ['We use no advertising or analytics cookies. The site stores one flag in your browser so the WhatsApp tip stays closed once you dismiss it. If that changes we will update this policy and ask for consent where the law requires.'] },
      { h: '4. WhatsApp conversations', p: ['When you message us on WhatsApp we can see your number, your profile name and what you write, and we use it to reply, handle your order and give support. WhatsApp is operated by WhatsApp LLC / Meta, and its own privacy policy covers message handling.'] },
      { h: '5. Subscription records', p: ['To run your subscription we keep only what is needed: your contact number, your plan with its start and end dates and, for MAG boxes, the device’s MAC address.'] },
      { h: '6. How long we keep data', p: ['Subscription and support records are kept for as long as they are needed to deliver the service and meet legal duties, then deleted.'] },
      { h: '7. Sharing', p: ['We never sell personal data. It is shared only with providers needed to run the service, or where the law requires it.'] },
      { h: '8. Your rights', p: [`To see, correct or delete your data, write to us on [WhatsApp](/contact/)${emailLine}. Depending on where you live, local law may give you more rights.`] },
      { h: '9. Updates', p: ['We may amend this policy. The “last updated” date shows the current version.'] },
    ],
  },

  refund: {
    path: '/refund-policy/',
    title: 'Refund Policy',
    seoTitle: 'WarpIPTV Refund Policy | 5 Days to Report a Fault',
    metaDescription: 'WarpIPTV refund policy: report a technical fault within 5 days of purchase and, if support cannot fix it, ask for your money back. Clear steps and conditions.',
    description: 'When a WarpIPTV plan can be refunded and how to ask.',
    sections: [
      { h: '1. Before you buy', p: ['Read the [setup guide](/installation/) for your device and ask the team about compatibility or particular channels first. A [free trial](/free-trial/) is available on request and removes most surprises.'] },
      { h: `2. ${facts.refundWindowDays ? `The ${facts.refundWindowDays}-day window` : 'Resolution period'}`, p: [facts.refundWindowDays ? `If a technical fault stops you using the service after activation, tell the team within ${facts.refundWindowDays} days of purchase. If it cannot be fixed within that time, you may request a refund.` : 'The team confirms the refund period in writing when you order.', 'To ask, message us on [WhatsApp](/contact/) with your order details and a short description of the fault.'] },
      { h: '3. When a refund does not apply', p: ['Refunds cover faults on our side that support cannot resolve. They normally do not apply when the cause is a connection slower than the recommended speed, a device that cannot run a suitable player, or a change of mind after the service worked as described.'] },
      { h: '4. Let us help first', p: ['Most problems, such as a [login error](/support/troubleshooting/#login-error), choosing a player or [buffering](/blog/stop-iptv-buffering/), are solved quickly. Please let the team help before a refund is processed.'] },
      { h: '5. How you are repaid', p: ['Approved refunds go back through the original payment method where possible. The timing depends on that method.'] },
      { h: '6. Your legal rights', p: ['Nothing here changes the rights you have under consumer protection law.'] },
    ],
  },

  dmca: {
    path: '/dmca/',
    title: 'DMCA & Copyright Policy',
    seoTitle: 'WarpIPTV DMCA & Copyright Policy | How to Report',
    metaDescription: 'WarpIPTV DMCA and copyright policy: how rights holders send a notice, what it must include, how counter-notices work and what happens to repeat infringers.',
    description: 'How rights holders can raise a copyright concern with WarpIPTV, and how counter-notices are handled.',
    sections: [
      { h: '1. Our position', p: ['WarpIPTV respects content owners and expects customers to do the same. We read every copyright notice and act on valid ones, which can mean removing or disabling access to the material.'] },
      { h: '2. Sending a notice', p: [`Send notices through [WhatsApp](/contact/)${emailLine}. Designated agent and postal address: ${placeholder('Copyright agent name and address')}. Please include:`], list: ['The physical or electronic signature of the rights holder or an authorised representative', 'The copyrighted work you believe has been infringed', 'The material or channel concerned, described precisely enough for us to find it', 'Your full name, postal address, phone number and email', 'A good-faith statement that the use is not authorised by the rights holder, its agent or the law', 'A statement, under penalty of perjury, that the notice is accurate and that you may act for the rights holder'] },
      { h: '3. Counter-notices', p: ['If you think material was removed by mistake, send a counter-notice with your contact details, a description of the material, a statement under penalty of perjury that it was removed in error, and your consent to the jurisdiction of the relevant court.'] },
      { h: '4. Repeat infringers', p: ['We may suspend or end the subscriptions of users who infringe copyright repeatedly.'] },
      { h: '5. Trademarks', p: ['Device, app and channel names on this site belong to their owners and appear only to describe [compatibility](/devices/). Mentioning them does not imply endorsement.'] },
    ],
  },
};
