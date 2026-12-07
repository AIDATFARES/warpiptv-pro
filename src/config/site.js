/**
 * WarpIPTV: central business configuration.
 * Every claim on the website is read from this file (or ./pricing.js).
 * `null` means "not confirmed": the UI hides it instead of guessing.
 */

export const site = {
  name: 'WarpIPTV',
  shortName: 'WarpIPTV',
  /** Other spellings people type into search (structured data, Google site name). */
  alternateNames: ['Warp IPTV', 'Warp TV', 'WarpTV', 'WarpIPTV subscription', 'warpiptv.pro'],
  contentUpdated: '2026-12-07',
  verification: { google: null, bing: null, yandex: null },
  legalName: null,
  /** www is the canonical host. Never mix it with the bare domain. */
  url: 'https://www.warpiptv.pro',
  locale: 'en',
  ogLocale: 'en_US',
  tagline: 'Live sport, films and series, wherever you watch.',
  description:
    'WarpIPTV is a 4K IPTV subscription for the USA, Canada and Europe: 50,000+ live channels, 200,000+ VOD movies and series, a TV guide, up to 3 screens and 24/7 WhatsApp help.',
  ogImage: '/og/warpiptv-share.png',
  themeColor: '#121316',

  contact: {
    whatsappE164: '+447882781998',
    whatsappDigits: '447882781998',
    email: null,
  },

  social: [],
};

/** Confirmed business facts. `null` = unconfirmed, hidden on the site. */
export const facts = {
  channelCount: 50000,
  vodCount: 200000,
  serverUptime: '99.9%',
  maxQuality: '4K Ultra HD & Full HD',
  epgAvailable: true,
  catchUpAvailable: null,
  activationTime: null,
  supportHours: '24/7',
  paymentMethods: [],
  refundWindowDays: 5,
  freeTrial: true,
  jurisdiction: null,
  servingRegions: ['USA', 'Canada', 'Europe'],
};

const B = 'WarpIPTV';

/** Prefilled WhatsApp messages, by context. */
export const whatsappMessages = {
  general: `Hello ${B}, can you tell me which plan fits my home?`,
  header: `Hello ${B}, one quick question before I order.`,
  support: `Hello ${B}, I am stuck during setup and need a hand.`,
  help: (topic) => `Hello ${B}, your help article "${topic}" did not fully solve it for me.`,
  installation: (device) => `Hello ${B}, I want to set up the service on my ${device}. Which player should I use?`,
  plan: (planLabel, devices) =>
    `Hello ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''}. What are the next steps?`,
  planPrice: (planLabel, devices, price) =>
    `Hello ${B}, I would like the ${planLabel} plan for ${devices} screen${devices > 1 ? 's' : ''} at ${price}. What are the next steps?`,
  channels: `Hello ${B}, is the channel I follow part of your line-up?`,
  category: (name) => `Hello ${B}, what exactly is in your ${name} section?`,
  freeTrial: `Hello ${B}, I would like to try the service for free first.`,
  reseller: (credits, price) =>
    credits
      ? `Hello ${B}, I am considering the ${credits}-credit reseller pack (${price}).`
      : `Hello ${B}, how does your reseller programme work?`,
  resellerDemo: `Hello ${B}, could you show me the reseller panel before I buy credits?`,
  footer: `Hello ${B}, I have a question for the team.`,
};
