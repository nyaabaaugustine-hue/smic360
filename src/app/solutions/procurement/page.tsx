import type { Metadata } from 'next';
import MarketingSubPage from '@/components/MarketingSubPage';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({
  title: 'Procurement & Supply',
  description: 'End-to-end procurement and supply services in Ghana: supplier sourcing, bulk procurement, logistics, quality assurance, and cost optimisation.',
  path: '/solutions/procurement/',
});

export default function ProcurementPage() {
  return (
    <MarketingSubPage
      badge="Procurement Solutions"
      heroTitle="Procurement &"
      heroEm="Supply"
      heroDesc="Streamlining global sourcing with precision and reliability. We act as your dedicated sourcing partner, simplifying complex supply chains to deliver high-quality materials and equipment at competitive prices."
      heroImg="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777872031/PROCURE_cmjr84.jpg"
      heroBgImage="https://res.cloudinary.com/dwsl2ktt2/image/upload/v1776533938/e21881a3_vb8pcu.jpg"
      overview="SMIC360's procurement division simplifies global sourcing for businesses across Ghana and West Africa. We leverage our extensive supplier network and negotiation expertise to source high-quality materials, equipment, and services at competitive prices — while handling logistics, quality assurance, and delivery end to end."
      services={[
        { icon: '🔍', title: 'Supplier Sourcing', desc: 'We identify and vet reliable suppliers worldwide to match your quality and cost requirements.' },
        { icon: '📦', title: 'Bulk Procurement', desc: 'Volume purchasing power that lowers unit costs for materials and equipment.' },
        { icon: '🚚', title: 'Logistics & Delivery', desc: 'End-to-end shipping, customs clearance, and last-mile delivery across Ghana.' },
        { icon: '✅', title: 'Quality Assurance', desc: 'Inspection and testing to ensure every item meets your specifications before delivery.' },
        { icon: '💰', title: 'Cost Optimisation', desc: 'Negotiated pricing and transparent cost breakdowns that protect your budget.' },
        { icon: '🤝', title: 'Supplier Management', desc: 'Ongoing supplier relationships that ensure continuity and reliability.' },
      ]}
      process={[
        { num: '01', title: 'Requirements', desc: 'We define your sourcing needs, specs, and budget.' },
        { num: '02', title: 'Sourcing', desc: 'We identify and vet suppliers globally.' },
        { num: '03', title: 'Quotation', desc: 'We present options with pricing and lead times.' },
        { num: '04', title: 'Delivery', desc: 'We handle shipping, customs, and delivery.' },
      ]}
      ctaTitle="Ready to streamline your supply chain?"
      ctaDesc="Let SMIC360 handle your procurement needs end to end."
      relatedLinks={[
        { href: '/solutions', label: 'All Solutions' },
        { href: '/contact', label: 'Contact Us' },
      ]}
    />
  );
}
