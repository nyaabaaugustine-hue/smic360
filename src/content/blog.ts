// Edit this file to add, remove, or update blog posts.
// The blog page reads from this module.

export interface BlogPost { img: string; category: string; date: string; title: string; excerpt: string; readTime: string; full: string; }

export function slugify(title: string) {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getPostBySlug(slug: string) {
  return posts.find((p) => slugify(p.title) === slug);
}

export const posts: BlogPost[] = [
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777114247/kkkl_nhdczf.avif',
    category: 'Marketing',
    date: 'March 2025',
    title: '5 Brand Strategy Mistakes Ghanaian Businesses Make (And How to Fix Them)',
    excerpt:
      "Brand-building in Ghana's fast-moving market demands more than a logo and a tagline. Here are the five most common pitfalls we see — and the strategic fixes that move the needle.",
    readTime: '6 min read',
    full: `Branding is one of the most misunderstood investments a Ghanaian business can make. Many companies pour money into design without first anchoring their identity in a clear strategic positioning. Here are the five mistakes we encounter most often:\n\n1. Copying competitors instead of differentiating. Your brand should make clear why you are the only logical choice for your ideal customer — not echo what the market leader already does.\n\n2. Inconsistent application. A logo alone is not a brand. Colour, typography, tone of voice, and visual language must be applied consistently across every touchpoint — from your business card to your Instagram page.\n\n3. Ignoring the local cultural context. Global aesthetics can work, but the brands that truly resonate in Ghana are those that speak authentically to the culture, values, and aspirations of their audience.\n\n4. Treating branding as a one-time exercise. Markets evolve. Brands must too. Conduct brand audits every 18–24 months to ensure your identity still serves your business goals.\n\n5. No brand guidelines document. Without documented guidelines, brand consistency breaks down the moment a new designer, vendor, or employee gets involved.\n\nThe fix? Start with a brand strategy workshop, define your positioning and personality first, then build visual identity from there. SMIC360 offers full brand strategy and identity packages tailored to the Ghanaian market.`,
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777111208/WhatsApp-Image-2025-08-18-at-14.16.35_e93040d9l_gwfnmu.jpg',
    category: 'Real Estate',
    date: 'February 2025',
    title: "Why The Phoenix Enclave Is Accra's Most Compelling Investment for 2025",
    excerpt:
      'With Greater Accra real estate demand outpacing supply, strategic gated communities represent the highest-yield opportunity for both homebuyers and investors.',
    readTime: '5 min read',
    full: `Greater Accra's housing deficit is not a new story — but the pace at which demand is now outstripping supply is creating a genuine window for investors who move early.\n\nThe Phoenix Enclave sits at the intersection of three powerful trends: rising demand for secured housing, a shortage of quality gated developments, and a growing Ghanaian middle class that prioritises lifestyle and safety above all.\n\nHere's why the numbers make sense for 2025:\n\nCapital appreciation. Properties in the Spintex corridor have appreciated at 12–18% annually over the past five years, driven by proximity to commercial hubs, the port, and Kotoka International Airport.\n\nRental yield. A 3-bedroom unit in a gated community in this corridor commands GH₵4,500–6,500/month in rental income — representing a gross yield of 8–11% at current pricing.\n\nLimited supply. There are fewer than 300 new gated community units planned for delivery in this corridor over the next 24 months. Demand from multinationals, returnees, and professionals far exceeds this pipeline.\n\nPhase II units at The Phoenix Enclave start from GH₵850,000. Contact our real estate team to request an investment brief and site visit.`,
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777106950/ec234641a21a9e03c50b708351c53603_vl5piv.jpg',
    category: 'Procurement',
    date: 'January 2025',
    title: 'How to Cut Procurement Costs by 20% Without Compromising Quality',
    excerpt:
      'Precision sourcing, vendor diversification, and contract negotiation are the three levers that saved our clients an average of 18–22% on annual supply budgets.',
    readTime: '7 min read',
    full: `Procurement inefficiency is one of the most overlooked drains on a Ghanaian business's bottom line. Most organisations either rely on a single supplier (creating dependency and paying above-market rates) or make ad hoc purchases without any strategic framework.\n\nHere are the three levers that consistently produce 18–22% savings for our clients:\n\n1. Vendor diversification. Maintaining relationships with at least three pre-qualified vendors per category creates competitive pressure. In our GNPC engagement, simply introducing a second technical consumables vendor reduced unit prices by 14% in the first quarter.\n\n2. Consolidated purchasing. Bundling orders across departments or subsidiaries increases volume — and volume drives price. We helped one client consolidate 11 separate office supply requisitions into a single quarterly contract, saving 19%.\n\n3. Contract terms negotiation. Price is only one dimension. Payment terms, warranty periods, delivery timelines, and penalty clauses all have monetary value. Our procurement team regularly negotiates extended payment terms that improve cash flow by 30–45 days.\n\nThe key insight: procurement savings are not a one-time event. They require an ongoing framework of vendor management, market benchmarking, and strategic buying. SMIC360's procurement division is available for both project-based and retainer engagements.`,
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777110562/A-Guide-to-Media-Buying-Definition-Importance-Impact-and-Benefits-scaled-copy_uidwzc.jpg',
    category: 'Marketing',
    date: 'December 2024',
    title: "The Definitive Guide to Media Buying in Ghana's Evolving Market",
    excerpt:
      'From TV and radio to programmatic digital — understanding the media landscape is the first step to spending your budget where it counts.',
    readTime: '8 min read',
    full: `Media buying in Ghana has changed dramatically. The days of simply placing an ad on GTV and hoping for the best are over. Today's media landscape is fragmented, data-driven, and increasingly digital.\n\nHere is what you need to know to spend your budget where it counts:\n\n1. Know your audience first. Before you buy a single spot, you need to know where your target audience spends their time. Radio still dominates in Ghana, but digital is growing fast.\n\n2. Negotiate everything. Rate cards are starting points, not final prices. Most media houses will offer 20-40% discounts for committed spend.\n\n3. Measure everything. If you cannot measure it, you cannot improve it. Use unique phone numbers, promo codes, and landing pages to track response.\n\n4. Diversify. Do not put all your budget in one channel. A mix of radio, OOH, and digital typically outperforms any single channel.\n\n5. Time it right. Timing matters more than volume. A well-timed campaign during a cultural moment can outperform a month of steady spend.\n\nSMIC360's media buying team has relationships with every major media house in Ghana. We negotiate rates, plan schedules, and track performance so you get maximum value from every cedi spent.`,
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777114247/kkkl_nhdczf.avif',
    category: 'Business',
    date: 'November 2024',
    title: 'Integrated Solutions: Why One Partner Is Better Than Five Vendors',
    excerpt:
      'Managing multiple suppliers creates brand inconsistency and drains management time. Here is why consolidating with one integrated partner saves money and improves results.',
    readTime: '5 min read',
    full: `Managing five separate vendors for marketing, procurement, real estate, and operations is a recipe for inconsistency, delays, and wasted money.\n\nHere is what our clients consistently report after 12 months with SMIC360:\n\nTime savings. Dealing with one account manager instead of five vendors saves an average of 6-8 hours of management time per week. That is 300+ hours per year redirected to growth activities.\n\nCost savings. Integrated engagements allow us to bundle services and allocate shared resources more efficiently. Clients on integrated retainers save 12-18% versus managing the same services separately.\n\nBrand consistency. When the same team manages your marketing communications, your office environment, and your external vendor relationships, the result is a coherent brand experience that builds trust with every stakeholder.\n\nFaster execution. No hand-offs. No briefing a new supplier from scratch. No waiting for a third party to confirm availability. Our teams move in coordination, not in sequence.\n\nIf you are currently managing more than three separate service providers for what are essentially business operations functions, it may be time to consolidate. Book a consultation with SMIC360 to explore what an integrated engagement could look like for your business.`,
  },
  {
    img: 'https://res.cloudinary.com/dwsl2ktt2/image/upload/v1777199309/VCC_dl6ehf.jpg',
    category: 'Marketing',
    date: 'October 2024',
    title: 'Corporate Branding vs. Product Branding: What Every Ghanaian CEO Needs to Know',
    excerpt:
      'Misunderstanding the difference between your corporate identity and product brands can dilute both. We break down when to invest in each, and how.',
    readTime: '6 min read',
    full: `Many Ghanaian CEOs use 'brand' and 'logo' interchangeably — and confuse corporate identity with product branding. This misunderstanding leads to misallocated budgets and diluted brand equity across the business.\n\nHere's the distinction that matters:\n\nCorporate branding is the identity of the organisation as a whole — its name, visual identity, tone of voice, values, and reputation. It speaks to employees, investors, regulators, and the public. It builds institutional trust over time.\n\nProduct branding is the identity of a specific product or product line. It speaks directly to the consumer at the moment of purchase. It drives trial, preference, and loyalty.\n\nThe two can — and often should — coexist. MTN's corporate brand is the parent. MoMo is a product brand. Both are strong. But they serve different audiences and different purposes.\n\nWhen should you invest in corporate branding? When raising capital, attracting talent, entering new markets, or managing a reputation challenge.\n\nWhen should you invest in product branding? When launching a new product, competing in a crowded consumer market, or repositioning an existing offer.\n\nMost Ghanaian SMEs need corporate branding first — to establish credibility and trust — before investing heavily in product-level campaigns. SMIC360's brand strategy team can help you sequence and prioritise your brand investments correctly.`,
  },
];
