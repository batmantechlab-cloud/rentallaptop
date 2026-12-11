import { site, products, tariffs, dayPrice, weeklyPrice, billingRules, faqs, chennaiAreas, locations } from "@/lib/site";
import { abs } from "@/lib/seo";

export const dynamic = "force-static";

const inr = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;

/** Plain-text summary for AI assistants and LLM-based search (llms.txt convention). */
export function GET() {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.name} is a laptop rental company in ${site.address.city}, ${site.address.region}, India. It rents laptops, MacBooks, gaming laptops, workstations and desktops by the hour, day, week or month to businesses, events, students and freelancers, with delivery within 4 hours in ${site.address.city}, free setup, on-site support and GST invoices.`,
    "",
    "## Key facts",
    `- Website: ${site.url}`,
    `- Phone / WhatsApp: ${site.phone}`,
    `- Email: ${site.email}`,
    `- Service area: ${site.address.city} (${chennaiAreas.map((a) => a.name).join(", ")})`,
    "- Hours: Monday to Saturday, 9 AM to 8 PM",
    "- Delivery: within 4 hours inside Chennai city limits; 4-hour replacement if a device fails",
    "- Customers: companies, startups, events and hackathons, training and exam centres, BPOs, students, freelancers",
    "- Documents: businesses need GST certificate, company PAN and a purchase order; individuals need Aadhaar or passport, PAN and a refundable deposit",
    "",
    "## Prices (INR, excluding GST)",
    ...tariffs.map((t) => `- ${t.name} laptop (${t.spec}): ${inr(t.hourly)}/hour, max ${inr(t.dailyMax)}/day, ${inr(weeklyPrice(t))}/week, ${inr(t.monthly)}/month`),
    ...products
      .filter((p) => !p.hourly)
      .flatMap((p) => p.configs.map((c) => `- ${p.name.replace(/s$/, "")} ${c.name} (${c.spec}): ${inr(dayPrice(c))}/day, ${inr(c.month)}/month`)),
    "",
    "## Billing rules",
    ...billingRules.map((r) => `- ${r}`),
    "",
    "## Pages",
    `- [Price list](${abs("/pricing")}): every hourly, daily, weekly and monthly price`,
    ...products.map((p) => `- [${p.keyword} in Chennai](${abs(`/rentals/${p.slug}`)}): ${p.intro}`),
    ...locations.map((l) => `- [Laptop rental in ${l.city}](${abs(`/locations/${l.slug}`)}): delivery areas`),
    ...chennaiAreas.map((a) => `- [Laptop on rent in ${a.name}, Chennai](${abs(`/locations/chennai/${a.slug}`)})`),
    `- [FAQ](${abs("/faq")})`,
    `- [Contact](${abs("/contact")})`,
    "",
    "## FAQ",
    ...faqs.flatMap((f) => [`### ${f.q}`, f.a, ""]),
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
