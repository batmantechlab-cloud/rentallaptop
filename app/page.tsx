import Link from "next/link";
import { faqs, site, products, chennaiAreas } from "@/lib/site";
import { faqLd } from "@/lib/seo";
import JsonLd from "@/components/JsonLd";
import HeroLaptop from "@/components/home/HeroLaptop";
import ProductRail from "@/components/home/ProductRail";
import Steps from "@/components/home/Steps";
import Bento from "@/components/home/Bento";
import Calculator from "@/components/home/Calculator";
import { TrustStrip, Guarantees } from "@/components/home/Trust";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";

export default function Home() {
  return (
    <>
      <JsonLd data={faqLd(faqs)} />
      <HeroLaptop />
      <TrustStrip />

      <ProductRail />
      <Calculator />

      <Steps />
      <Bento />

      <Faq items={faqs} />
      <Guarantees />

      <section className="section why" aria-labelledby="why-title">
        <div className="container">
          <p className="eyebrow">Rent vs. buy</p>
          <h2 id="why-title" className="h2">
            Renting <em>simply costs less.</em>
          </h2>
          <div className="compare">
            <Reveal className="compare-col buy">
              <h3>Buying 25 laptops</h3>
              <ul>
                <li><span>Upfront cost</span><strong>₹16,25,000</strong></li>
                <li><span>IT setup time</span><strong>2–3 weeks</strong></li>
                <li><span>Repairs & spares</span><strong>Your problem</strong></li>
                <li><span>Resale after 3 yrs</span><strong>~20% value</strong></li>
              </ul>
            </Reveal>
            <Reveal className="compare-col rent" delay={0.12}>
              <h3>Renting 25 laptops with {site.name}</h3>
              <ul>
                <li><span>Upfront cost</span><strong>Refundable deposit only*</strong></li>
                <li><span>Ready to use</span><strong>In 4 hours</strong></li>
                <li><span>Repairs & spares</span><strong>4-hr swap, free</strong></li>
                <li><span>Pay for</span><strong>Only the hours you use</strong></li>
              </ul>
            </Reveal>
          </div>
          <p className="fine">*Security deposit of at least one month&apos;s rent, refunded on return. Comparison based on Core i5, 16 GB business laptops.</p>
        </div>
      </section>

      <section className="section" aria-labelledby="seo-title">
        <div className="container seo-copy">
          <p className="eyebrow">Laptop rental Chennai</p>
          <h2 id="seo-title" className="h2">Rent a laptop in Chennai, <em>by the hour.</em></h2>
          <p>
            {site.name} is a laptop rental service in Chennai for businesses, events, students and freelancers. Rent a
            laptop from ₹69 per hour (minimum 3 hours, capped daily), or take weekly and monthly rental plans for longer
            projects. Our rental laptops include Dell, HP and Lenovo business laptops, Apple MacBooks, RTX gaming laptops,
            workstations and complete desktop sets.
          </p>
          <p>
            Every laptop on rent is delivered within 4 hours, set up with licensed software, and covered by free on-site
            support and a 4-hour replacement. Companies get a GST invoice; individuals rent with simple KYC and a
            refundable deposit.
          </p>
          <h3 className="h3">Rentals</h3>
          <ul className="tag-list">
            {products.map((p) => (
              <li key={p.slug}><Link href={`/rentals/${p.slug}`}>{p.keyword} in Chennai</Link></li>
            ))}
          </ul>
          <h3 className="h3">Laptop rental near you</h3>
          <ul className="tag-list">
            {chennaiAreas.map((a) => (
              <li key={a.slug}><Link href={`/locations/chennai/${a.slug}`}>Laptop on rent in {a.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
