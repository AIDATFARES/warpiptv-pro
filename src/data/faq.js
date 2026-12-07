export const faqCategories = [
  {
    id: 'basics',
    title: 'About WarpIPTV',
    items: [
      { q: 'What is WarpIPTV?', a: 'WarpIPTV is an IPTV subscription: live television and a library of films and series delivered through your home internet, with no dish and no cable box. You add a player app to a TV, stick, phone or computer, enter one login and the channel list appears. Each common device has its own [setup guide](/installation/).' },
      { q: 'Is it written WarpIPTV or Warp IPTV?', a: 'Both point to the same service. The name is written WarpIPTV, and plenty of people type Warp IPTV, Warp TV or WarpIPTV subscription instead (the web address is warpiptv.pro). Searching for any of those spellings brings you to this website.' },
      { q: 'What do I get with a subscription?', a: 'Every plan includes 50,000+ live channels and 200,000+ VOD movies and series, grouped by country and category, in 4K and Full HD, plus a TV guide. The [channels page](/channels/) shows how the line-up is laid out.' },
      { q: 'Do I still need a dish, an aerial or a set-top box?', a: 'No. Everything travels over your internet connection. All you need is a [supported screen](/devices/), a player app and the login we send you.' },
      { q: 'Can I try it for free?', a: 'Yes. Send a [free trial request](/free-trial/) and the team replies on WhatsApp with test access, so you can judge the picture at home before paying.' },
      { q: 'Which countries is it for?', a: 'WarpIPTV is built for homes in the USA, Canada and Europe, and the line-up carries channels from all over the world. If you live elsewhere, [ask the team](/contact/) and you will get a direct answer.' },
    ],
  },
  {
    id: 'plans',
    title: 'Plans and screens',
    items: [
      { q: 'How long can I subscribe for?', a: 'There are three lengths, 3, 6 and 12 months, each available for 1, 2 or 3 screens. The [pricing page](/pricing/) shows every total together with its monthly equivalent.' },
      { q: 'What is a screen?', a: 'One screen means one device playing at a given moment. You may install the app on as many devices as you like; the plan only limits how many play together.' },
      { q: 'Is the 2-screen plan better value than two 1-screen plans?', a: 'Yes, it costs 10% less than buying two single-screen plans of the same length, which suits a shared household.' },
      { q: 'Can I add a screen or renew later?', a: 'Usually yes. [Write to the team](/contact/) with your plan details and they explain how to add a screen or renew.' },
      { q: 'Will I be billed again automatically?', a: 'No. This website stores no card details, so nothing renews on its own. You decide when to renew, through WhatsApp.' },
    ],
  },
  {
    id: 'devices',
    title: 'Devices and apps',
    items: [
      { q: 'What can I watch it on?', a: 'Fire TV and Firestick, Android TV and Google TV, Samsung and LG Smart TVs, Apple TV, MAG boxes, iPhone and iPad, Android phones and tablets, Windows computers and Macs. The [devices page](/devices/) lists every one.' },
      { q: 'Which player app should I choose?', a: 'It depends on your screen. When you order, the team suggests a player that fits your exact model, and the [login help](/support/getting-started/#login-details) explains what each type of app asks for.' },
      { q: 'Does it work when I travel?', a: 'Yes. The login works on any internet connection, provided you stay within the screen count of your plan.' },
    ],
  },
  {
    id: 'setup',
    title: 'Installing and signing in',
    items: [
      { q: 'How will I get my login?', a: 'After the order is confirmed, the team sends Xtream Codes details, an M3U link or a MAG portal address on WhatsApp. [This help article](/support/getting-started/#login-details) compares the three formats.' },
      { q: 'Is setup complicated?', a: 'No. Install a player, enter your details and wait for the first load. Every [setup guide](/installation/) takes a few minutes, and the team can talk you through it live.' },
      { q: 'Is a TV guide included?', a: 'Yes. The EPG comes with every plan and shows in players that support it. If it looks empty, the [blank guide fix](/support/troubleshooting/#blank-guide) helps.' },
    ],
  },
  {
    id: 'payment',
    title: 'Payment and refunds',
    items: [
      { q: 'How do I pay?', a: 'Send your choice from the [pricing page or the order form](/order/). The team confirms the payment options and activates your line in the WhatsApp chat. Nothing is charged on this website.' },
      { q: 'What if it does not work for me?', a: 'If a technical fault stops you watching and the team cannot solve it within 5 days of purchase, you can request a refund. The terms are in the [refund policy](/refund-policy/).' },
    ],
  },
  {
    id: 'help',
    title: 'Fixing problems',
    items: [
      { q: 'How much bandwidth do I need?', a: 'Allow roughly 10 Mbps per screen for Full HD and 25 Mbps or more per screen for 4K. A network cable beats Wi-Fi. The [buffering guide](/blog/stop-iptv-buffering/) walks through each check.' },
      { q: 'One channel will not load. What now?', a: 'Open two other channels to rule out your connection, restart the app, then [tell us the channel name](/contact/). More fixes are on the [troubleshooting page](/support/troubleshooting/).' },
      { q: 'When is support available?', a: 'Around the clock. A real person answers WhatsApp messages 24/7 about setup, playback and your account.' },
    ],
  },
];

export const allFaq = faqCategories.flatMap((c) => c.items);

export const homeFaq = [
  faqCategories[0].items[0],
  faqCategories[0].items[1],
  faqCategories[0].items[4],
  faqCategories[1].items[1],
  faqCategories[2].items[0],
  faqCategories[4].items[1],
  faqCategories[5].items[0],
];

export const pricingFaq = [
  faqCategories[1].items[0],
  faqCategories[1].items[1],
  faqCategories[1].items[2],
  faqCategories[1].items[4],
  faqCategories[4].items[0],
  faqCategories[4].items[1],
];

export const trialFaq = [
  { q: 'Is the trial really free?', a: 'Yes. No card is needed, and the team sends your test access on WhatsApp.' },
  { q: 'What should I check during the trial?', a: 'Open the live channels you actually watch, look at the TV guide and judge the picture on your own device and connection. Put your must-have channels in the form, and the [plan guide](/blog/pick-the-right-iptv-plan/) has more ideas.' },
  { q: 'What happens when the trial is over?', a: 'You are not charged. If you liked it, pick a [plan](/pricing/) and the team activates it.' },
  { q: 'Can I test on a MAG box?', a: 'Yes. Select “MAG portal” in the form, then send the MAC address printed under the box when the team replies.' },
];

export const resellerFaq = [
  { q: 'How much is a credit?', a: 'One credit equals one month of service for one client connection. A 12-month single-screen line uses 12 credits, and a 3-month two-screen line uses 6.' },
  { q: 'Who sets my clients’ prices?', a: 'You do. The [profit calculator](/reseller/#calculator) gives a quick estimate of your margin.' },
  { q: 'How do I get panel access?', a: 'Pick a credit pack and send the request on WhatsApp. Once payment is confirmed, the team opens your panel.' },
  { q: 'Can I see the panel before I buy?', a: 'Yes. Ask for a demo on WhatsApp and the team shows how lines are created and renewed.' },
  { q: 'Who supports my clients?', a: 'You are their first contact. The WarpIPTV team backs you up 24/7 on WhatsApp, and your clients can read the free public [setup guides](/installation/).' },
];
