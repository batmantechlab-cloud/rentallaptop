import Link from "next/link";
import { products, tariffs, billingRules, weeklyPrice, faqs, site } from "@/lib/site";
import { pageMeta, breadcrumbLd, faqLd, abs } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Magnetic from "@/components/Magnetic";

export const metadata = pageMeta({
  title: "Laptop Rental Price in Chennai: Hourly, Daily, Weekly & Monthly",
  description:
    "Laptop rental prices in Chennai: Core i5 from ₹69/hour (max ₹299/day, ₹2,999/month), Core i7 from ₹99/hour, RTX from ₹129/hour. MacBook, workstation and desktop rental prices too.",
  path: "/pricing",
  keywords: ["laptop rental price Chennai", "laptop on rent price", "laptop rent per day", "laptop rent per month", "MacBook rental price"],
});

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
];

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
const dayRate = (c: { month: number; dailyMax?: number }) => c.dailyMax ?? Math.round(c.month * 0.25);

const pricingFaqs = [
  { q: "How much does it cost to rent a laptop in Chennai?", a: `A Core i5 laptop with 16 GB RAM costs ₹69 per hour (minimum 3 hours a day), at most ₹299 per day, ${inr(weeklyPrice(tariffs[0]))} per week or ₹2,999 per month at ${site.name}. Prices exclude GST.` },
  { q: "What is the price of a MacBook on rent in Chennai?", a: "MacBook Air M2 rental starts at ₹3,499 per month. MacBook Pro M3 Pro is ₹6,999 per month and MacBook Pro M4 Max is ₹11,999 per month. Short rentals from 1 day are available." },
  { q: "Is the security deposit included in the rental price?", a: "No. A refundable security deposit of at least one month's rent is collected separately and returned within 1 working day of the device coming back." },
  ...faqs.filter((f) => /GST|extend/i.test(f.q)),
];

const offersLd = {
  "@context": "https://schema.org",
  "@type": "OfferCatalog",
  name: `${site.name} rental price list`,
  url: abs("/pricing"),
  itemListElement: products.flatMap((p) =>
    p.configs.map((c) => ({
      "@type": "Offer",
      name: `${p.name} ${c.name} (${c.spec}) on rent`,
      url: abs(`/rentals/${p.slug}`),
      priceCurrency: "INR",
      price: c.month,
      priceSpecification: [
        { "@type": "UnitPriceSpecification", price: c.month, priceCurrency: "INR", unitCode: "MON", valueAddedTaxIncluded: false },
        ...(c.hourly ? [{ "@type": "UnitPriceSpecification", price: c.hourly, priceCurrency: "INR", unitCode: "HUR", valueAddedTaxIncluded: false }] : []),
      ],
      availability: "https://schema.org/InStock",
      areaServed: { "@type": "City", name: "Chennai" },
      seller: { "@id": abs("/#business") },
    }))
  ),
};

export default function Pricing() {
  return (
    <>
      <JsonLd data={[breadcrumbLd(crumbs), offersLd, faqLd(pricingFaqs)]} />
      <PageHero
        eyebrow="Pricing"
        title={<>Laptop rental prices, <em>all in one place.</em></>}
        lead={`Every ${site.name} price in Chennai: hourly, daily, weekly and monthly. Prices exclude GST. Delivery, setup and on-site support are free.`}
        crumbs={crumbs}
      >
        <div className="hero-actions">
          <Magnetic href="/#calculator">Open the price calculator</Magnetic>
          <Magnetic href="/contact" variant="ghost">Get a written quote</Magnetic>
        </div>
      </PageHero>

      <section className="section" aria-labelledby="hourly-title">
        <div className="container">
          <h2 id="hourly-title" className="h2">Hourly laptop rental <em>prices.</em></h2>
          <div className="tariff-table-wrap">
            <table className="tariff-table">
              <caption>Laptops billed by the hour (minimum 3 hours per day)</caption>
              <thead>
                <tr><th scope="col">Laptop</th><th scope="col">Per hour</th><th scope="col">Max per day</th><th scope="col">Per week</th><th scope="col">Per month</th></tr>
              </thead>
              <tbody>
                {tariffs.map((t) => (
                  <tr key={t.id}>
                    <th scope="row">{t.name} <small>({t.spec})</small></th>
                    <td>{inr(t.hourly)}</td>
                    <td>{inr(t.dailyMax)}</td>
                    <td>{inr(weeklyPrice(t))}</td>
                    <td>{inr(t.monthly)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="all-title">
        <div className="container">
          <h2 id="all-title" className="h2">Every device, <em>every plan.</em></h2>
          {products.map((p) => (
            <div key={p.slug} className="tariff-table-wrap">
              <table className="tariff-table">
                <caption><Link href={`/rentals/${p.slug}`}>{p.keyword} in Chennai</Link></caption>
                <thead>
                  <tr><th scope="col">Configuration</th><th scope="col">{p.hourly ? "Per hour" : "Per day"}</th><th scope="col">Per month</th></tr>
                </thead>
                <tbody>
                  {p.configs.map((c) => (
                    <tr key={c.name}>
                      <th scope="row">{c.name} <small>({c.spec})</small></th>
                      <td>{c.hourly ? `${inr(c.hourly)} (max ${inr(dayRate(c))}/day)` : inr(dayRate(c))}</td>
                      <td>{inr(c.month)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ))}
        </div>
      </section>

      <section className="section" aria-labelledby="rules-title">
        <div className="container seo-copy">
          <h2 id="rules-title" className="h2">How billing <em>works.</em></h2>
          <ul className="check-list">
            {billingRules.map((r) => <li key={r}>{r}</li>)}
            <li>All prices are in Indian rupees and exclude 18% GST. A GST invoice is provided.</li>
          </ul>
        </div>
      </section>

      <Faq items={pricingFaqs} title="Pricing questions" />
      <CtaBand />
    </>
  );
}
