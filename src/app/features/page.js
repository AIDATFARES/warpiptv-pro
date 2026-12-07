import Image from 'next/image';
import Link from 'next/link';
import Icon from '@/components/Icon';
import Reveal from '@/components/Reveal';
import { CardGrid } from '@/components/Sections';
import { CtaBand, JsonLd, PageHero, SectionHead } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { features } from '@/data/content';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'WarpIPTV Features: 4K, TV Guide, VOD, 3 Login Types';
const description =
  'WarpIPTV features: the best IPTV subscription bundles 50,000+ channels, 200,000+ VOD movies & series, 4K and Full HD, a TV guide and 24/7 WhatsApp help.';
const path = '/features/';

export const metadata = buildMetadata({ title, description, path });

const deep = [
  {
    eyebrow: 'Live TV',
    title: 'Live TV laid out like a proper programme guide',
    text: 'Every channel shows its logo and what is on right now, and groups follow type and country. Hop from sport to news to entertainment with the remote, and pin the channels you love.',
    points: ['50,000+ live channels', 'Now and next on every channel', 'Favourites and recent channels in most players'],
    image: '/images/player/wp-09.webp',
    alt: 'WarpIPTV player showing a premium channel group on the left with a period drama playing in the main window',
    w: 1920,
    h: 980,
    raw: true,
  },
  {
    eyebrow: 'VOD',
    title: '200,000+ VOD movies and series for when live TV is not enough',
    text: 'Films and shows live on separate shelves, each with a poster and a rating. Episodes follow their seasons, and most players resume at the minute you stopped.',
    points: ['Films and complete series', 'Posters, ratings and synopses', 'Resume where you left off in most players'],
    image: '/images/player/wp-05.webp',
    alt: 'WarpIPTV player on a US news network category with a live headline broadcast playing',
    w: 1920,
    h: 952,
    raw: true,
  },
  {
    eyebrow: 'Every screen',
    title: 'One plan for every screen in the house',
    text: 'Install the player on all your devices. The plan decides how many play together, so a match, a drama and a cartoon can run at the same time.',
    points: ['1, 2 or 3 screens at once', 'Smart TVs, sticks, MAG boxes, phones and computers', 'A separate setup guide for every device'],
    image: '/images/sections/wp-device-lineup.webp',
    alt: 'Illustration of a TV, laptop, phone and streaming stick all playing WarpIPTV',
    w: 1200,
    h: 800,
  },
];

export default function FeaturesPage() {
  const crumbs = [{ name: 'Features', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Features"
        title="What every WarpIPTV plan includes"
        lead="One WarpIPTV subscription brings live TV, a VOD library, a programme guide and three login types. This page explains what each part means in daily use, before you compare the [plans](/pricing/)."
      />
      <section className="section" aria-labelledby="all-features-title">
        <div className="container">
          <SectionHead eyebrow="Overview" title="Eight features in every plan" id="all-features-title">
            None is an add-on: all of them come with every [plan](/pricing/), whatever its length or screen count.
          </SectionHead>
          <CardGrid items={features} cols={4} />
        </div>
      </section>

      {deep.map((d, i) => (
        <section key={d.title} className={`section${i % 2 === 0 ? ' section--alt' : ''}`} aria-labelledby={`deep-${i}`}>
          <div className={`container split${i % 2 ? ' split--reverse' : ''}`}>
            <Reveal className="split__media">
              <div className="media-frame media-frame--tilt">
                <Image src={d.image} alt={d.alt} width={d.w} height={d.h} sizes="(max-width: 900px) 100vw, 560px" unoptimized={d.raw} />
              </div>
            </Reveal>
            <Reveal>
              <span className="eyebrow">{d.eyebrow}</span>
              <h2 id={`deep-${i}`}>{d.title}</h2>
              <p className="lead">{d.text}</p>
              <ul className="check-list">
                {d.points.map((p) => <li key={p}><Icon name="check" /> <span>{p}</span></li>)}
              </ul>
            </Reveal>
          </div>
        </section>
      ))}

      <section className="section section--alt" aria-labelledby="login-title">
        <div className="container">
          <SectionHead eyebrow="Login options" title="Three ways to log in" id="login-title">
            The team sends the type that suits your device. The [getting started help](/support/getting-started/#login-details) explains each one in more depth.
          </SectionHead>
          <div className="grid grid--3">
            <div className="card card--hover"><div className="icon-badge"><Icon name="lock" /></div><h3>Xtream Codes</h3><p>A server address, a username and a password. Groups, the guide and the VOD shelves all load through it, so most current players favour it.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="doc" /></div><h3>M3U link</h3><p>One web address that almost every player can open, including <Link href="/installation/windows/">VLC on a computer</Link>.</p></div>
            <div className="card card--hover"><div className="icon-badge"><Icon name="box" /></div><h3>MAG portal</h3><p>Meant for MAG set-top boxes and linked to the MAC address of the box. The <Link href="/installation/mag/">MAG guide</Link> shows where to enter it.</p></div>
          </div>
        </div>
      </section>

      <CtaBand
        title="Check every feature on your own TV"
        text="Ask for a [free trial](/free-trial/), or go straight to the plans."
        primary={{ href: '/pricing/', label: 'Pick a plan' }}
        whatsappMessage={whatsappMessages.freeTrial}
        whatsappLabel="Start a free trial"
      />
    </>
  );
}
