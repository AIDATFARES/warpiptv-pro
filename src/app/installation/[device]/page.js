import Link from 'next/link';
import { notFound } from 'next/navigation';
import Icon from '@/components/Icon';
import FaqAccordion from '@/components/FaqAccordion';
import WhatsAppButton from '@/components/WhatsAppButton';
import { CtaBand, JsonLd, PageHero, RichText } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { getGuide, guides } from '@/data/guides';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, faqLd, graph, howToLd, plainText, webPageLd } from '@/lib/jsonld';

/** Per-device meta descriptions (unique per guide). */
const guideMeta = {
  firestick: 'WarpIPTV on Firestick or Fire TV: get a player from the Amazon Appstore, log in and open 50,000+ channels in up to 4K. Short steps, fixes and help.',
  'android-tv': 'WarpIPTV on Android TV or Google TV: add a player from Google Play, log in and watch live TV plus 200,000+ VOD titles on your big screen.',
  'samsung-tv': 'WarpIPTV on Samsung Smart TV with no extra box: choose a player in Samsung Apps, link your playlist and watch 4K channels with the TV guide.',
  'lg-tv': 'WarpIPTV on LG webOS TV: download a player, connect your playlist and stream live sport, news and movies with no extra hardware. Fixes included.',
  'apple-tv': 'WarpIPTV on Apple TV: grab an App Store player, log in with the Siri Remote and watch live channels and 4K films on tvOS in a few quick steps.',
  mag: 'WarpIPTV on MAG box: send the MAC address, enter the portal URL, restart and the channels load with the guide. Error fixes and 24/7 WhatsApp help.',
  iphone: 'WarpIPTV on iPhone or iPad: add a player, log in and carry live TV and series with you, then AirPlay it to the TV at home. Quick and simple.',
  android: 'WarpIPTV on Android phone or tablet: download a Google Play player, log in and watch live TV on the move, or cast it to the TV in one tap.',
  windows: 'WarpIPTV on Windows: play live TV and 4K films with a Microsoft Store player or VLC and your M3U link. Clear steps and quick fixes for PC users.',
  mac: 'WarpIPTV on Mac: turn a MacBook or iMac into a TV with a native player or VLC, 50,000+ live channels and 200,000+ VOD titles. Simple steps.',
};

const guideTitle = (name) => {
  const long = `WarpIPTV on ${name}: Setup Guide for 4K IPTV`;
  return long.length <= 60 ? long : `WarpIPTV on ${name}`;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ device: g.slug }));
}

export async function generateMetadata({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) return {};
  return buildMetadata({
    title: guideTitle(g.device.seoName || g.device.name),
    description: guideMeta[g.device.slug] || `WarpIPTV guide for ${g.device.seoName || g.device.name}: install a player, enter your login and watch 50,000+ channels in 4K, with 24/7 WhatsApp help from the team.`,
    path: `/installation/${g.slug}/`,
  });
}

export default async function GuidePage({ params }) {
  const { device } = await params;
  const g = getGuide(device);
  if (!g) notFound();
  const path = `/installation/${g.slug}/`;
  const crumbs = [
    { name: 'Setup guides', path: '/installation/' },
    { name: g.device.name, path },
  ];
  const related = g.related.map(getGuide).filter(Boolean);

  return (
    <>
      <JsonLd
        data={graph(
          webPageLd({ path, name: g.title, description: plainText(g.intro) }),
          breadcrumbLd(crumbs),
          howToLd(g),
          faqLd(g.faq),
        )}
      />
      <PageHero breadcrumbs={crumbs} eyebrow="Setup guide" title={g.title} lead={g.intro}>
        <div className="btn-row">
          <a href="#steps" className="btn btn--primary">Jump to the steps</a>
          <WhatsAppButton message={whatsappMessages.installation(g.device.name)} variant="outline">
            Help me install it
          </WhatsAppButton>
        </div>
      </PageHero>

      <section className="section">
        <div className="container guide-layout">
          <div>
            <div className="guide-section">
              <h2>Before you begin</h2>
              <ul className="req-list">
                {g.requirements.map((r) => (
                  <li key={r}><Icon name="check" /> {r}</li>
                ))}
              </ul>
            </div>

            <div className="guide-section" id="steps">
              <h2>Setting up WarpIPTV on {g.device.short}</h2>
              <ol className="step-list">
                {g.steps.map((s) => (
                  <li key={s.title}>
                    <h3>{s.title}</h3>
                    <p><RichText text={s.body} /></p>
                  </li>
                ))}
              </ol>
            </div>

            <div className="guide-section">
              <h2>When {g.device.short} misbehaves</h2>
              <div className="grid" style={{ gap: 14 }}>
                {g.troubleshooting.map((t) => (
                  <div key={t.q} className="card" style={{ padding: 22 }}>
                    <h3 style={{ fontSize: '1.02rem' }}>{t.q}</h3>
                    <p><RichText text={t.a} /></p>
                  </div>
                ))}
              </div>
            </div>

            <div className="guide-section">
              <h2>{g.device.short} FAQ</h2>
              <FaqAccordion items={g.faq} defaultOpen={-1} />
            </div>
          </div>

          <aside className="guide-aside" aria-label="Guide navigation">
            <div className="card">
              <p className="heading-style guide-aside__title">Need a hand?</p>
              <p style={{ marginBottom: 16 }}>Send your device model and a photo of the screen, or look through the <Link href="/support/">help centre</Link>.</p>
              <WhatsAppButton message={whatsappMessages.installation(g.device.name)} block size="sm">
                Chat on WhatsApp
              </WhatsAppButton>
            </div>
            {related.length > 0 && (
              <div className="card">
                <p className="heading-style guide-aside__title">Related devices</p>
                <ul>
                  {related.map((r) => (
                    <li key={r.slug}><Link href={`/installation/${r.slug}/`}>{r.device.name}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div className="card">
              <p className="heading-style guide-aside__title">More pages</p>
              <ul>
                <li><Link href="/devices/">Supported devices</Link></li>
                <li><Link href="/pricing/">Pricing</Link></li>
                <li><Link href="/faq/">FAQ</Link></li>
                <li><Link href="/support/getting-started/">Getting started help</Link></li>
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <CtaBand
        title={`Ready for WarpIPTV on ${g.device.short}?`}
        text="Choose a [WarpIPTV plan](/pricing/) or [request a free trial](/free-trial/). Your login comes to you on WhatsApp once the line is active."
        whatsappMessage={whatsappMessages.installation(g.device.name)}
        whatsappLabel="Message the team"
      />
    </>
  );
}
