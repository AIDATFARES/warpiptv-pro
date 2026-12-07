/** Marketing content blocks. Every claim here must stay accurate for WarpIPTV. */

export const categoryTabs = [
  { id: 'all', label: 'All sections' },
  { id: 'sport', label: 'Sport' },
  { id: 'screen', label: 'Films & series' },
  { id: 'live', label: 'News & networks' },
  { id: 'family', label: 'Kids & family' },
  { id: 'world', label: 'World TV' },
];

export const categories = [
  { id: 'soccer', tab: 'sport', icon: 'trophy', tone: 'orange', title: 'Football, league after league', text: 'Domestic leagues, cup nights and international weeks sit in their own groups, with kick-off times visible in the guide well ahead of time.' },
  { id: 'us-leagues', tab: 'sport', icon: 'trophy', tone: 'pink', title: 'NFL, NBA, MLB and NHL packages', text: 'Each league has a package folder, and many games get a channel of their own, so the match you want is not buried in one long list.' },
  { id: 'fight-race', tab: 'sport', icon: 'bolt', tone: 'butter', title: 'Race weekends and fight nights', text: 'Formula 1 weekends, boxing cards and MMA events are collected together so they are easy to find when the event is live.' },
  { id: 'films', tab: 'screen', icon: 'film', tone: 'orange', title: 'Films on demand', text: 'More than 200,000 VOD titles in total. Every film comes with a poster, a rating and a short synopsis before you press play.' },
  { id: 'boxsets', tab: 'screen', icon: 'play', tone: 'pink', title: 'Series from season one', text: 'Shows are split into seasons and episodes, so you can start from the pilot or carry on where last night ended.' },
  { id: 'uhd', tab: 'screen', icon: 'spark', tone: 'butter', title: 'A 4K corner', text: 'Ultra HD material has its own groups, with Full HD alternatives close by for slower connections and older screens.' },
  { id: 'news', tab: 'live', icon: 'news', tone: 'orange', title: 'Round-the-clock news', text: 'National and global news channels stay on air day and night, from the early bulletin to the late-evening round-up.' },
  { id: 'local', tab: 'live', icon: 'tv', tone: 'pink', title: 'Networks and local stations', text: 'The big US networks appear together with regional stations by city, each showing what is on now and what follows.' },
  { id: 'lifestyle', tab: 'live', icon: 'music', tone: 'butter', title: 'Food, travel, music and docs', text: 'Lifestyle, documentary and music channels fill the evenings when there is no match to follow.' },
  { id: 'cartoons', tab: 'family', icon: 'kids', tone: 'orange', title: 'Cartoons and kids’ TV', text: 'Children’s networks are grouped together, and most player apps let you hide the adult sections behind a PIN.' },
  { id: 'family-films', tab: 'family', icon: 'users', tone: 'pink', title: 'Family film night', text: 'Animated features and all-ages titles are gathered in the VOD shelves, ready for a weekend afternoon.' },
  { id: 'world', tab: 'world', icon: 'globe', tone: 'butter', title: 'Television from other countries', text: 'Packages from Europe, Latin America, Africa, the Middle East and Asia suit households that speak more than one language.' },
];

export const steps = [
  { n: 1, title: 'Choose your plan', text: 'Select 1, 2 or 3 screens and 3, 6 or 12 months on the [pricing page](/pricing/). Prefer to watch first? Ask for a [free trial](/free-trial/).', href: '/pricing/', cta: 'See the plans' },
  { n: 2, title: 'Confirm on WhatsApp', text: 'Your choice becomes a ready-made chat message. After payment is agreed, your [login details](/support/getting-started/#login-details) arrive in the same conversation.', href: '/order/', cta: 'Open the order form' },
  { n: 3, title: 'Install a player and watch', text: 'Follow the [guide for your device](/installation/), type in the login and the channel list loads. If a step fails, the team is on WhatsApp.', href: '/installation/', cta: 'Find your guide' },
];

/** Real customer reviews only. Leave empty until there are genuine, consented reviews. */
export const reviews = [];

export const screenFilters = [{ id: 'all', label: 'All' }];

const S = (name) => `/images/player/${name}.webp`;

const SIZE = {
  'wp-01': [1920, 951], 'wp-02': [1920, 956], 'wp-03': [1920, 949], 'wp-04': [1920, 952], 'wp-05': [1920, 946],
  'wp-06': [1920, 947], 'wp-07': [1920, 945], 'wp-08': [1920, 946], 'wp-09': [1920, 918], 'wp-10': [1920, 980],
  'wp-11': [1920, 971], 'wp-12': [1920, 968],
};
export const screenSize = (src) => SIZE[src.split('/').pop().replace('.webp', '')] || [1920, 950];

/** Real player captures. Captions say only what is visible; channels come from all over the world. */
export const screens = [
  { id: 'uk-football', tag: 'Football', image: S('wp-01'), title: 'A cup match with the sports list beside it', text: 'A UK sports group with one channel per fixture on the left and a football match playing on the right.' },
  { id: 'nbc-network', tag: 'Networks', image: S('wp-02'), title: 'A US network and its local stations', text: 'An NBC group listing stations by city, each with its programme, and a drama scene in the preview window.' },
  { id: 'mlb-package', tag: 'Baseball', image: S('wp-03'), title: 'An MLB package, game by game', text: 'Every fixture of the package has its own entry, with a pitcher on screen in the live preview.' },
  { id: 'nba-package', tag: 'Basketball', image: S('wp-04'), title: 'NBA games with the scoreboard in view', text: 'Basketball channels named by matchup, and a live game with the score running along the bottom.' },
  { id: 'news-us', tag: 'News', image: S('wp-05'), title: 'A news network category', text: 'US news channels listed with what is on now, and a live headline broadcast in the player.' },
  { id: 'spiderman', tag: '4K films', image: S('wp-06'), title: 'A 4K film playing from the movie list', text: 'The movie categories on the left, a superhero film open in the player with a progress bar and controls.' },
  { id: 'family-film', tag: 'Family', image: S('wp-07'), title: 'An animated family film', text: 'The same movie browser with a cartoon feature playing, the category list still visible on the left.' },
  { id: 'new-release', tag: 'Drama', image: S('wp-08'), title: 'A 2026 release from the film shelves', text: 'A new drama opened from the Apple+ group of the film section, with the player controls at the bottom.' },
  { id: 'hbo-drama', tag: 'Premium', image: S('wp-09'), title: 'A premium channel group', text: 'A premium-originals list on the left and a period drama playing in the main window.' },
  { id: 'abc-morning', tag: 'Local TV', image: S('wp-10'), title: 'A morning show and the day’s schedule', text: 'ABC stations sorted by city, a morning programme on air and the timeline strip underneath.' },
  { id: 'cbs-regional', tag: 'Local TV', image: S('wp-11'), title: 'A regional feature on a CBS station', text: 'A network group with stations from many cities and a local-interest story in the preview.' },
  { id: 'hockey', tag: 'Hockey', image: S('wp-12'), title: 'Ice hockey with the guide timeline', text: 'A Canadian sports group, a live game with the scoreline in the corner and the programme timeline below.' },
];

/** Headline numbers (confirmed facts only, see config/site.js). */
export const highlights = [
  { icon: 'tv', value: '50,000+', label: 'live channels' },
  { icon: 'film', value: '200,000+', label: 'VOD movies & series' },
  { icon: 'spark', value: '4K & FHD', label: 'picture quality' },
  { icon: 'shield', value: '99.9%', label: 'server uptime' },
  { icon: 'epg', value: 'EPG', label: 'TV guide included' },
  { icon: 'screens', value: '1 to 3', label: 'screens per plan' },
  { icon: 'chat', value: '24/7', label: 'WhatsApp help' },
  { icon: 'globe', value: 'USA, CA, EU', label: 'home markets' },
];

export const features = [
  { icon: 'spark', title: 'Sharp picture, 4K when available', text: 'Plenty of channels and titles come in 4K, the rest in Full HD. The result also depends on your TV and on [how fast your line is](/blog/stop-iptv-buffering/).' },
  { icon: 'epg', title: 'A programme guide built in', text: 'The [EPG](/support/troubleshooting/#blank-guide) loads in supported players, so you can see the evening’s schedule at a glance.' },
  { icon: 'devices', title: 'Nothing new to buy', text: 'Install a player app on a [screen you already have](/devices/): Fire TV, Smart TV, Apple TV, MAG, phone, tablet or computer.' },
  { icon: 'doc', title: 'Choose how you log in', text: 'Xtream Codes, an M3U link or a MAG portal are all supported. The [login help](/support/getting-started/#login-details) tells you which one your app wants.' },
  { icon: 'grid', title: 'Tidy channel groups', text: 'Sport, news, films, kids and world TV are sorted by type and country, which keeps the [line-up](/channels/) easy to browse.' },
  { icon: 'screens', title: 'A plan sized to your home', text: 'Put the player on as many devices as you like. The [screen count of your plan](/pricing/) is how many can play together.' },
  { icon: 'chat', title: 'A human answers', text: 'Message the [support team](/support/) at any hour and a person looks at your problem instead of pasting a script.' },
  { icon: 'gift', title: 'Test it first', text: 'Request a [free trial](/free-trial/) and check the picture on your own TV and connection before you pay.' },
];

/** Short reassurances shown near the plans. */
export const promises = [
  { icon: 'gift', title: 'Try before you pay', text: 'Watch WarpIPTV on your own screen with a [free trial](/free-trial/) before spending anything.' },
  { icon: 'plans', title: 'Clear prices', text: 'Every [plan card](/pricing/) shows the total, the length and the screens. No lock-in and no extras added later.' },
  { icon: 'shield', title: '5-day refund window', text: 'If a technical fault stops playback and support cannot solve it, the [refund policy](/refund-policy/) applies for 5 days.' },
  { icon: 'globe', title: 'Built for three regions', text: 'Made for homes in the USA, Canada and Europe, with channels from every part of the world.' },
];
