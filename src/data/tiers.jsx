// Purchases are handled by itch.io, which acts as Merchant of Record:
// it collects payment, handles VAT, and processes refunds.
export const STORE_URL = "https://baj.itch.io/drafft-2";

const tiers = [
  {
    name: "Drafft",
    id: "perpetual",
    href: "/download",
    price: {
      once: {
        price: "$39.90",
        checkoutHref: STORE_URL,
        // Optional sale display. Outside the sale window the card shows `price`.
        discountedPrice: "$19.95",
        discountedNote: "Winter Sale on itch.io — 50% off",
        saleStartsAt: "2026-12-17T18:00:00Z",
        saleEndsAt: "2027-01-05T18:00:00Z",
      },
    },
    description: "One payment. Yours forever.",
    features: [
      "All Drafft features",
      "Lifetime updates",
      "Offline-first, private data",
      "Optional multiuser (bring your own database)",
      "Up to 5 personal devices",
      "Commercial use allowed",
    ],
    featured: true,
    cta: "Get Drafft",
    umamiEvent: "cta-purchase-perpetual",
  },
];

export default tiers;
