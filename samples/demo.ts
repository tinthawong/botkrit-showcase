import { cartTotal, memberPrice, tierFor, TIERS } from "./membership-discount";
import { canMove, formatBaht, orderNumber, statusLabel } from "./order-format";
import { queryCatalog, type Product } from "./catalog-query";

const tier = tierFor(3, null);
console.log(`Tier for 3 products: ${TIERS[tier].label}`);
console.log(`Member price of 1,000: ${formatBaht(memberPrice(1000, tier))}`);

const cart = cartTotal(
  [
    { name: "Sample Tool A", unitPrice: 990, quantity: 1 },
    { name: "Sample Course", unitPrice: 1500, quantity: 1 },
  ],
  tier,
);
console.log(`Cart: subtotal ${formatBaht(cart.subtotal)}, discount ${formatBaht(cart.discount)}, total ${formatBaht(cart.total)}`);

console.log(`Order ${orderNumber(new Date(2026, 0, 15), 42)}: ${statusLabel("verifying")} / ${statusLabel("verifying", "th")}`);
console.log(`pending -> paid allowed? ${canMove("pending", "paid")}`);
console.log(`verifying -> paid allowed? ${canMove("verifying", "paid")}`);

const products: Product[] = [
  { slug: "tool-a", name: "Sample Tool A", category: "ea", price: 990, releasedAt: "2026-03-01" },
  { slug: "tool-b", name: "Sample Tool B", category: "ea", price: 1490, releasedAt: "2026-06-10" },
  { slug: "ind-a", name: "Sample Indicator", category: "indicator", price: 490, releasedAt: "2026-05-20" },
  { slug: "course-a", name: "Sample Course", category: "course", price: 1500, releasedAt: "2026-02-14" },
  { slug: "tool-c", name: "Sample Tool C", category: "ea", price: 690, releasedAt: "2026-08-05" },
];

const result = queryCatalog(products, { category: "ea", sort: "price-asc", pageSize: 2, page: 1 });
console.log(`EA page ${result.page}/${result.totalPages}:`, result.items.map((p) => p.name).join(", "));
