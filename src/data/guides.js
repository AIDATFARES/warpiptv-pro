import { devices } from './devices';

/**
 * Setup guides, one per supported device. Steps are app-neutral: the WarpIPTV
 * team tells each customer which login type applies (Xtream Codes, M3U link
 * or MAG portal) and which player runs best on their hardware.
 */

const loginStep = {
  title: 'Enter your login details',
  body: 'Use the [login type](/support/getting-started/#login-details) you received: Xtream Codes (server address, username and password) or an M3U link. Type it in rather than pasting, because logins are case-sensitive and a hidden space after the password is the most common reason for “login failed”.',
};

const firstLoadStep = {
  title: 'Let the first load finish, then pick favourites',
  body: 'The first sign-in downloads the channel list and the guide, which can take a minute or two. Open a group, play a channel and star the ones you watch every day so they stay at the top.',
};

const sharedRequirements = [
  'An active WarpIPTV plan or free trial, with the login delivered on WhatsApp',
  'A stable internet connection (on a TV, a cable is better than Wi-Fi)',
  'A little free storage for one player app',
];

const sharedFixes = [
  {
    q: 'The player rejects my login',
    a: 'Type the details by hand instead of pasting them. Look for capital letters, a zero mistaken for an O, and make sure the server address starts with “http://” and ends with its port number. Still refused? Send a screenshot through the [contact page](/contact/).',
  },
  {
    q: 'Channels freeze or buffer',
    a: 'Restart the device and the router, use a cable if you can and pause big downloads on the network. Also check that you stay within the screen count of [your plan](/pricing/). Our [buffering guide](/blog/stop-iptv-buffering/) covers every test.',
  },
  {
    q: 'The TV guide is empty',
    a: 'Guide data may take a few minutes after the first sign-in. If it stays blank, look for “Refresh EPG” or “Update guide” in the player settings, or read the [blank guide fix](/support/troubleshooting/#blank-guide).',
  },
];

const deviceGuides = {
  firestick: {
    intro:
      'A Fire TV Stick can make nearly any HDMI television a WarpIPTV screen. Install one player from the Amazon Appstore, enter your [login](/support/getting-started/#login-details) once, and the channel list is ready whenever you switch the TV on.',
    requirements: ['A Fire TV Stick, Fire TV Cube or Fire TV Edition TV signed in to an Amazon account'],
    steps: [
      { title: 'Choose Find, then Search', body: 'On the Fire TV home screen, highlight Find and select Search. You can also hold the microphone button on the remote and say the name of the player our team gave you.' },
      { title: 'Download the player', body: 'Open the app page, press Get or Download, and wait until the button changes to Open. Unsure which player to pick? [Ask us](/contact/) before installing anything.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The player stutters or closes by itself', a: 'Go to Settings, Applications, Manage Installed Applications, select the player, then Clear cache and Force stop. Restart from Settings, My Fire TV, Restart. A stick that is almost full is a common cause, so delete apps you do not use.' },
    ],
  },
  'android-tv': {
    intro:
      'Android TV and Google TV sets, Chromecast with Google TV and the NVIDIA Shield all install players directly from Google Play. Once signed in it behaves like a built-in TV app, and the same login works on [Android phones](/installation/android/).',
    requirements: ['An Android TV or Google TV device signed in to a Google account'],
    steps: [
      { title: 'Open Google Play', body: 'On Google TV, go to the Apps tab and select Search for apps. On older Android TV models, open the Play Store from the apps row.' },
      { title: 'Install the player', body: 'Search for the player our team recommended (see [getting started](/support/getting-started/)), press Install, then Open.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app stays on its start logo', a: 'Open Settings, Apps, select the player and clear its cache and data. Restart from Settings, System, Restart, then sign in again.' },
    ],
  },
  'samsung-tv': {
    intro:
      'Samsung Smart TVs run Tizen and include a store with several IPTV players. Some accept your WarpIPTV login on the TV; others display a device code you activate on the player’s website. [LG owners](/installation/lg-tv/) follow almost the same route.',
    requirements: ['A Samsung Smart TV (Tizen) that is online and signed in to a Samsung account'],
    steps: [
      { title: 'Go to Apps in Smart Hub', body: 'Press Home on the remote, open Apps and use the magnifier to search for the player our team named.' },
      { title: 'Install and launch it', body: 'Select Install, then Open. If the app shows a device ID or MAC address instead of a login form, write it down for the next step.' },
      { title: 'Activate the TV or sign in', body: 'For apps with a device code, visit the player’s site on a phone or PC, enter the code and add your M3U link or Xtream details there. Other apps take the login directly on the TV. You can also send the code to the [team](/contact/) to double-check it.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'I cannot find the player in the store', a: 'App lists vary by country and model year. Ask for an alternative that runs on your set, or connect a [Firestick](/installation/firestick/) to an HDMI port as an easy workaround.' },
    ],
  },
  'lg-tv': {
    intro:
      'LG TVs use webOS and the LG Content Store. Add a player there and WarpIPTV plays on the TV itself with no extra box. The route is close to the one for [Samsung TVs](/installation/samsung-tv/).',
    requirements: ['An LG Smart TV (webOS) connected to the internet'],
    steps: [
      { title: 'Open the LG Content Store', body: 'Press Home on the Magic Remote and open the LG Content Store (shown simply as Apps on some models).' },
      { title: 'Install the player', body: 'Search for the player we recommended, select Install and start it from the home bar when it finishes.' },
      { title: 'Register the TV or sign in', body: 'If the app shows a MAC address or device key, register it on the player’s website together with your playlist. Otherwise type your login on the TV.' },
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'Sport looks choppy', a: 'Switch off TruMotion (motion smoothing) in the picture menu and use a network cable if possible. The [buffering guide](/blog/stop-iptv-buffering/) explains why wired is steadier.' },
    ],
  },
  'apple-tv': {
    intro: 'On Apple TV, WarpIPTV runs in an App Store player operated with the Siri Remote, which makes for one of the tidiest living-room setups. Other screens are covered in the [setup guides](/installation/).',
    requirements: ['An Apple TV HD or Apple TV 4K on a current tvOS'],
    steps: [
      { title: 'Open the App Store', body: 'On the home screen, open the App Store and select Search.' },
      { title: 'Download the player', body: 'Find the player we named, select Get and open it when the download ends.' },
      loginStep,
      firstLoadStep,
    ],
    troubleshooting: [
      { q: 'The app will not launch after a tvOS update', a: 'Hold the TV button and select Restart, or go to Settings, System, Restart. If that does not help, delete and reinstall the app and [let us know](/contact/) if it comes back.' },
    ],
  },
  mag: {
    intro:
      'MAG boxes need no apps. They load WarpIPTV from a portal that identifies the box by its MAC address. We link the box to your plan and send a [portal address](/support/getting-started/#login-details) for the settings menu.',
    requirements: ['A MAG box connected to your TV and the internet', 'The MAC address on the sticker under the box (it normally starts with 00:1A:79)'],
    steps: [
      { title: 'Send the MAC address', body: 'Message us the MAC address from the sticker [on WhatsApp](/contact/). We attach it to your plan and answer with your portal URL.' },
      { title: 'Open the portal settings', body: 'On the box, go to Settings, System settings, Servers, Portals.' },
      { title: 'Add the portal', body: 'Call Portal 1 “WarpIPTV”, type the portal URL exactly as we sent it and press OK.' },
      { title: 'Restart the box', body: 'Select Restart portal, or unplug the box for ten seconds. The channel list loads while it starts up.' },
    ],
    troubleshooting: [
      { q: '“Authentication failed” appears at start-up', a: 'Compare the MAC address you sent with the sticker one character at a time, look for typos in the portal URL and restart. The [login help](/support/getting-started/#login-details) explains portals.' },
    ],
  },
  iphone: {
    intro: 'With an App Store player, WarpIPTV travels with your iPhone or iPad: the kitchen, the garden, a hotel abroad. At home it pairs well with [Apple TV](/installation/apple-tv/).',
    requirements: ['An iPhone or iPad on a recent iOS or iPadOS'],
    steps: [
      { title: 'Install a player', body: 'Open the App Store, search for the player we suggested and tap Get.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: send it to the TV', body: 'Most players support AirPlay. Tap the AirPlay icon in the app, or open Control Center and choose Screen Mirroring.' },
    ],
    troubleshooting: [
      { q: 'Video stops on mobile data', a: 'Open Settings, Mobile Data (Cellular) and allow the player to use data. Live TV uses a lot, so see the [buffering guide](/blog/stop-iptv-buffering/) for tips to cut it.' },
    ],
  },
  android: {
    intro: 'Google Play offers many IPTV players for Android phones and tablets, so WarpIPTV can go wherever you have a [stable connection](/blog/stop-iptv-buffering/).',
    requirements: ['An Android phone or tablet with Google Play'],
    steps: [
      { title: 'Download a player', body: 'Open Google Play, search for the player we recommended and tap Install.' },
      loginStep,
      firstLoadStep,
      { title: 'Optional: cast to the TV', body: 'If the player supports Chromecast, tap the cast icon while a channel plays to send it to your TV.' },
    ],
    troubleshooting: [
      { q: 'Playback stops when the screen turns off', a: 'Open Settings, Apps, your player, Battery and allow unrestricted background activity.' },
    ],
  },
  windows: {
    intro: 'On a Windows PC, install an IPTV player from the Microsoft Store or load your playlist in a media player such as VLC. The [Mac guide](/installation/mac/) is almost the same.',
    requirements: ['A PC running Windows 10 or 11'],
    steps: [
      { title: 'Pick a player', body: 'Install the IPTV player we suggested from the Microsoft Store, or download VLC from its official website.' },
      { title: 'Load the playlist', body: 'In an IPTV player, sign in as in the next step. In VLC, choose Media, Open Network Stream, paste your [M3U link](/support/getting-started/#login-details) and press Play.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, press Ctrl + L to see the full playlist. A dedicated IPTV player adds groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'VLC plays only one channel', a: 'Open View, Playlist (Ctrl + L) to list every channel and switch between them.' },
    ],
  },
  mac: {
    intro: 'On a Mac, watch WarpIPTV in a native Mac App Store player or open the playlist in VLC, the same way you would on a [Windows PC](/installation/windows/).',
    requirements: ['A Mac on a recent macOS'],
    steps: [
      { title: 'Pick a player', body: 'Install the player we recommended from the Mac App Store, or get VLC from its official site.' },
      { title: 'Load the playlist', body: 'In an IPTV player, enter your login. In VLC, choose File, Open Network, paste your [M3U link](/support/getting-started/#login-details) and click Open.' },
      loginStep,
      { title: 'Browse the channels', body: 'In VLC, open Window, Playlist to see every channel. Dedicated players add groups, favourites and the guide.' },
    ],
    troubleshooting: [
      { q: 'macOS blocks the app', a: 'Apps from outside the App Store may need approval in System Settings, Privacy & Security. Download only from the App Store or the developer’s own site, and [ask us](/contact/) if in doubt.' },
    ],
  },
};

const relatedMap = {
  firestick: ['android-tv', 'samsung-tv', 'lg-tv'],
  'android-tv': ['firestick', 'android', 'samsung-tv'],
  'samsung-tv': ['lg-tv', 'firestick', 'android-tv'],
  'lg-tv': ['samsung-tv', 'firestick', 'android-tv'],
  'apple-tv': ['iphone', 'mac', 'firestick'],
  mag: ['android-tv', 'firestick', 'samsung-tv'],
  iphone: ['apple-tv', 'android', 'mac'],
  android: ['android-tv', 'iphone', 'windows'],
  windows: ['mac', 'android', 'firestick'],
  mac: ['windows', 'iphone', 'apple-tv'],
};

export const guides = devices
  .filter((d) => d.supported && deviceGuides[d.slug])
  .map((d) => {
    const g = deviceGuides[d.slug];
    return {
      slug: d.slug,
      device: d,
      title: `How to install IPTV on ${d.name}`,
      intro: g.intro,
      requirements: [...sharedRequirements, ...g.requirements],
      steps: g.steps,
      troubleshooting: [...g.troubleshooting, ...sharedFixes],
      faq: [
        {
          q: `Which player works best on ${d.short}?`,
          a: 'Player apps change often, so the [WarpIPTV team](/contact/) names one that runs well on your exact model right now. Ask on WhatsApp whenever you like.',
        },
        {
          q: `Does one plan cover ${d.short} and my other devices?`,
          a: 'Yes. Install the player on every device you own. How many can stream at once depends on the [screens in your plan](/pricing/).',
        },
      ],
      related: (relatedMap[d.slug] || []).filter((s) => deviceGuides[s]),
    };
  });

export const getGuide = (slug) => guides.find((g) => g.slug === slug);
