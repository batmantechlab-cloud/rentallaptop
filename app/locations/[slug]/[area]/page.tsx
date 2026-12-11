import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { chennaiAreas, locations, products, faqs, site } from "@/lib/site";
import { pageMeta, breadcrumbLd, areaLd, faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Magnetic from "@/components/Magnetic";
import Icon from "@/components/Icon";

type Props = { params: Promise<{ slug: string; area: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return chennaiAreas.map((a) => ({ slug: "chennai", area: a.slug }));
}

const find = (slug: string, area: string) => {
  const l = locations.find((x) => x.slug === slug);
  const a = chennaiAreas.find((x) => x.slug === area);
  return l && a ? { l, a } : null;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, area } = await params;
  const f = find(slug, area);
  if (!f) return {};
  const { l, a } = f;
  return pageMeta({
    title: `Laptop on Rent in ${a.name}, ${l.city} from ₹69/hour`,
    description: `Rent a laptop, MacBook or desktop in ${a.name}, ${l.city}. Delivery within ${l.delivery}, hourly, daily, weekly & monthly rental plans, free setup and GST invoice. Call ${site.phone}.`,
    path: `/locations/${l.slug}/${a.slug}`,
    keywords: [`laptop on rent in ${a.name}`, `laptop rental ${a.name}`, `rent laptop ${a.name} ${l.city}`, `MacBook on rent ${a.name}`, `desktop rental ${a.name}`],
  });
}

export default async function AreaPage({ params }: Props) {
  const { slug, area } = await params;
  const f = find(slug, area);
  if (!f) notFound();
  const { l, a } = f;

  const crumbs = [
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: l.city, path: `/locations/${l.slug}` },
    { name: a.name, path: `/locations/${l.slug}/${a.slug}` },
  ];
  const areaFaqs = [
    { q: `How fast can I get a rental laptop in ${a.name}?`, a: `Orders confirmed before 2 PM are usually delivered to ${a.name} within ${l.delivery}, with setup at your desk or home.` },
    { q: `What is the laptop rental price in ${a.name}?`, a: `Laptops start at ₹69 per hour (minimum 3 hours a day), capped at ₹299 per day, or ₹2,999 per month for a Core i5 with 16 GB RAM. Prices exclude GST.` },
    { q: `Can individuals and students rent a laptop in ${a.name}?`, a: `Yes. Students, freelancers and individuals in ${a.name} can rent with Aadhaar or passport, PAN and a refundable security deposit.` },
    ...faqs.slice(2, 5),
  ];
  const nearby = a.nearby.map((s) => chennaiAreas.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => !!x);
  const msg = encodeURIComponent(`Hi ${site.name}, I need a laptop on rent in ${a.name}, ${l.city}.`);

  return (
    <>
      <JsonLd data={[breadcrumbLd(crumbs), areaLd(a, l), faqLd(areaFaqs)]} />
      <PageHero
        eyebrow={`${a.name}, ${l.city}`}
        title={<>Laptop on rent in <em>{a.name}.</em></>}
        lead={`${a.note} ${site.name} delivers rental laptops, MacBooks, desktops and workstations to ${a.name} within ${l.delivery}, set up and ready to work.`}
        crumbs={crumbs}
      >
        <div className="hero-actions">
          <Magnetic href={`https://wa.me/${site.whatsapp}?text=${msg}`} external>Get a quote on WhatsApp</Magnetic>
          <Magnetic href={site.phoneHref} variant="ghost">Call {site.phone}</Magnetic>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="area-what">
        <div className="container">
          <p className="eyebrow">Rental laptops in {a.name}</p>
          <h2 id="area-what" className="h2">What you can rent in <em>{a.name}.</em></h2>
          <div className="cat-grid">
            {products.map((p, i) => (
              <Reveal key={p.slug} delay={(i % 4) * 0.05}>
                <Link href={`/rentals/${p.slug}`} className="cat-card" style={{ "--h": p.hue } as React.CSSProperties}>
                  <span className="rail-icon"><Icon name={p.slug} size={30} /></span>
                  <h3>{p.keyword} in {a.name}</h3>
                  <span className="cat-price">
                    {p.hourly ? `from ₹${p.hourly}/hour` : `from ₹${p.from.toLocaleString("en-IN")}/month`}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="area-why">
        <div className="container seo-copy">
          <h2 id="area-why" className="h2">Laptop rental for {a.who} in {a.name}</h2>
          <p>
            Need a laptop for rent in {a.name} for a day, a week or a full project? {site.name} rents business laptops
            (Core i5 and i7), Apple MacBooks, RTX gaming laptops, workstations and complete desktop sets across {a.name} and
            the rest of {l.city}. Pay by the hour from ₹69, with a daily cap, or choose weekly and monthly plans for longer
            rentals.
          </p>
          <p>
            Every rental laptop arrives with a licensed OS, antivirus and the software you ask for, and comes with free
            on-site support. If anything fails, we replace it within {l.delivery}. Businesses get a GST invoice for input
            tax credit; individuals only need simple KYC and a refundable deposit.
          </p>
          {nearby.length > 0 && (
            <>
              <h3 className="h3">Also serving areas near {a.name}</h3>
              <ul className="tag-list">
                {nearby.map((n) => (
                  <li key={n.slug}><Link href={`/locations/${l.slug}/${n.slug}`}>Laptop rental in {n.name}</Link></li>
                ))}
                <li><Link href={`/locations/${l.slug}`}>All of {l.city}</Link></li>
              </ul>
            </>
          )}
        </div>
      </section>

      <Faq items={areaFaqs} title={`Renting a laptop in ${a.name}`} />
      <CtaBand title={`Need a laptop in ${a.name}?`} />
    </>
  );
}
