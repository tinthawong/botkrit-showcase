export type Tier = "member" | "silver" | "gold" | "vip";

export interface TierRule {
  label: string;
  minProducts: number;
  discountPercent: number;
}

// Example values for the showcase; real store settings may differ.
export const TIERS: Record<Tier, TierRule> = {
  member: { label: "Member", minProducts: 0, discountPercent: 0 },
  silver: { label: "Silver", minProducts: 3, discountPercent: 5 },
  gold: { label: "Gold", minProducts: 6, discountPercent: 10 },
  vip: { label: "VIP", minProducts: Number.POSITIVE_INFINITY, discountPercent: 15 },
};

const EARNED_ORDER: Tier[] = ["gold", "silver", "member"];

export function tierFor(productsOwned: number, vipUntil: Date | null, now = new Date()): Tier {
  if (vipUntil && vipUntil.getTime() > now.getTime()) return "vip";
  return EARNED_ORDER.find((t) => productsOwned >= TIERS[t].minProducts) ?? "member";
}

export function memberPrice(listPrice: number, tier: Tier): number {
  const discounted = listPrice * (1 - TIERS[tier].discountPercent / 100);
  return Math.round(discounted);
}

export interface CartLine {
  name: string;
  unitPrice: number;
  quantity: number;
}

export interface CartTotal {
  subtotal: number;
  discount: number;
  total: number;
}

export function cartTotal(lines: CartLine[], tier: Tier): CartTotal {
  const subtotal = lines.reduce((sum, l) => sum + l.unitPrice * l.quantity, 0);
  const total = lines.reduce((sum, l) => sum + memberPrice(l.unitPrice, tier) * l.quantity, 0);
  return { subtotal, discount: subtotal - total, total };
}
