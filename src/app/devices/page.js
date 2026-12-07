import Link from 'next/link';
import { DeviceCard } from '@/components/Sections';
import Reveal from '@/components/Reveal';
import { CtaBand, JsonLd, PageHero } from '@/components/ui';
import { whatsappMessages } from '@/config/site';
import { deviceGroups, supportedDevices } from '@/data/devices';
import { buildMetadata } from '@/lib/seo';
import { breadcrumbLd, graph, webPageLd } from '@/lib/jsonld';

const title = 'WarpIPTV Devices: Firestick, Smart TV, Phone, PC, MAG';
const description =
  'WarpIPTV plays on Firestick, Samsung, LG, Android TV, Apple TV, MAG, iPhone, Android, Windows and Mac: the best IPTV subscription for every screen, in 4K.';
const path = '/devices/';

export const metadata = buildMetadata({ title, description, path });

export default function DevicesPage() {
  const crumbs = [{ name: 'Devices', path }];
  const list = supportedDevices();
  return (
    <>
      <JsonLd data={graph(webPageLd({ path, name: title, description }), breadcrumbLd(crumbs))} />
      <PageHero
        breadcrumbs={crumbs}
        eyebrow="Supported devices"
        title="Devices that play WarpIPTV"
        lead="WarpIPTV plays inside player apps, so nearly any recent TV, stick, set-top box, phone, tablet or computer can run it. Find your device, see which app store it uses and open its [setup guide](/installation/). One plan covers every device, and the screen count decides how many play together."
      />
      <section className="section">
        <div className="container">
          {deviceGroups.map((g) => {
            const items = list.filter((d) => d.group === g.id);
            if (!items.length) return null;
            return (
              <div key={g.id} className="device-group">
                <h2>{g.label}</h2>
                <div className="device-grid">
                  {items.map((d, i) => (
                    <Reveal key={d.slug} delay={(i % 4) * 0.05}>
                      <DeviceCard device={d} />
                    </Reveal>
                  ))}
                </div>
              </div>
            );
          })}
          <p className="muted" style={{ marginTop: 40 }}>
            Cannot see your device? Anything that can run a player reading Xtream Codes or an M3U playlist should work. <Link href="/contact/">Ask the team</Link> before ordering, or read how the <Link href="/support/getting-started/#login-details">login types</Link> differ.
          </p>
        </div>
      </section>
      <CtaBand
        title="Not sure which device to pick?"
        text="Tell the [WarpIPTV team](/contact/) what is plugged into your TV and they will suggest the smoothest option. The [login help](/support/getting-started/#login-details) compares the choices too."
        primary={{ href: '/installation/', label: 'Open the setup guides' }}
        whatsappMessage={whatsappMessages.support}
      />
    </>
  );
}
