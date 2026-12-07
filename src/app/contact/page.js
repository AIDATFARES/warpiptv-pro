import Link from 'next/link';
import Icon from '@/components/Icon';
import { ContactForm } from '@/components/Forms';
import WhatsAppButton from '@/components/WhatsAppButton';
import { JsonLd, PageHero } from '@/components/ui';
import { facts, site, whatsappMessages } from '@/config/site';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'WarpIPTV Contact: Talk to a Real Person on WhatsApp';
const description =
  'WarpIPTV answers on WhatsApp 24/7: ask about the best IPTV subscription, request a free trial or get setup help for 50,000+ channels in 4K.';
const path = '/contact/';

export const metadata = buildMetadata({ title, description, path });

const expect = [
  { icon: 'clock', title: 'How fast we reply', text: `The team is online ${facts.supportHours || 'as often as possible'}, including weekends and public holidays.` },
  { icon: 'search', title: 'A faster way', text: 'Many common fixes are already written up in the help centre and the FAQ.', href: '/support/', cta: 'Search the help articles' },
  { icon: 'doc', title: 'What to include', text: 'Your device model, the player app and a photo of the error. With those three, a single reply usually solves it.' },
];

export default function ContactPage() {
  const crumbs = [{ name: 'Contact', path }];
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description, type: 'ContactPage' }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Contact"
        title="Contact the WarpIPTV team"
        lead="WhatsApp is the fastest way to reach WarpIPTV, day or night. Ask about [plans](/pricing/), check a channel, request a [free trial](/free-trial/) or get help with [setup](/installation/)."
      />

      <section className="section">
        <div className="container contact-grid">
          <ContactForm />
          <div className="contact-side">
            <div className="card contact-card contact-card--wa">
              <div className="icon-badge"><Icon name="whatsapp" /></div>
              <h2>Chat on WhatsApp</h2>
              <p>Prefer not to fill in a form? Start the chat right now.</p>
              <WhatsAppButton message={whatsappMessages.general} block>Chat on WhatsApp</WhatsAppButton>
            </div>
            {site.contact.email && (
              <div className="card contact-card">
                <div className="icon-badge"><Icon name="mail" /></div>
                <h2>Email</h2>
                <p><a href={`mailto:${site.contact.email}`}>{site.contact.email}</a></p>
              </div>
            )}
            {expect.map((e) => (
              <div key={e.title} className="card card--quiet contact-tip">
                <Icon name={e.icon} />
                <div>
                  <h3>{e.title}</h3>
                  <p>{e.text}</p>
                  {e.href && <Link href={e.href} className="text-link">{e.cta} <Icon name="arrow" /></Link>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
