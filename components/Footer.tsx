import Link from "next/link";
import { site, products, locations } from "@/lib/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/" className="logo">
            <img className="logo-mark" src="/logo-512.png" alt="" width={36} height={36} />
            {site.name}
          </Link>
          <p>{site.tagline} Laptops, MacBooks, desktops and workstations on rent for businesses and individuals since {site.founded}.</p>
          <address>
            {[site.address.street, site.address.city, site.address.postalCode].filter(Boolean).join(", ")}, {site.address.region}
            <br />
            <a href={site.phoneHref}>{site.phone}</a> · <a href={`mailto:${site.email}`}>{site.email}</a>
          </address>
        </div>
        <nav aria-label="Rentals">
          <h2>Rentals</h2>
          <ul>
            {products.map((p) => (
              <li key={p.slug}>
                <Link href={`/rentals/${p.slug}`}>{p.keyword}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Locations">
          <h2>Locations</h2>
          <ul>
            {locations.map((l) => (
              <li key={l.slug}>
                <Link href={`/locations/${l.slug}`}>{l.city}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <ul>
            <li><Link href="/about">About us</Link></li>
            <li><Link href="/contact">Contact</Link></li>
            <li><Link href="/pricing">Pricing</Link></li>
            <li><Link href="/faq">FAQ</Link></li>
            <li><a href={site.social.linkedin} rel="noopener noreferrer" target="_blank">LinkedIn</a></li>
            <li><a href={site.social.instagram} rel="noopener noreferrer" target="_blank">Instagram</a></li>
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {year} {site.legalName} All rights reserved.</span>
        <span>GST-billed rentals · Chennai</span>
      </div>
    </footer>
  );
}
