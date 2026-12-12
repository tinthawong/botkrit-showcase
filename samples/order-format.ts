export type OrderStatus = "pending" | "verifying" | "paid" | "rejected" | "cancelled";

const STATUS_LABELS: Record<OrderStatus, { en: string; th: string }> = {
  pending: { en: "Awaiting payment", th: "รอชำระเงิน" },
  verifying: { en: "Checking payment", th: "กำลังตรวจสอบ" },
  paid: { en: "Paid", th: "ชำระแล้ว" },
  rejected: { en: "Payment rejected", th: "ไม่ผ่านการตรวจสอบ" },
  cancelled: { en: "Cancelled", th: "ยกเลิก" },
};

const NEXT_STATUS: Record<OrderStatus, OrderStatus[]> = {
  pending: ["verifying", "cancelled"],
  verifying: ["paid", "rejected"],
  rejected: ["verifying", "cancelled"],
  paid: [],
  cancelled: [],
};

const baht = new Intl.NumberFormat("th-TH", {
  style: "currency",
  currency: "THB",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

export function formatBaht(amount: number): string {
  return baht.format(amount);
}

export function statusLabel(status: OrderStatus, lang: "en" | "th" = "en"): string {
  return STATUS_LABELS[status][lang];
}

export function canMove(from: OrderStatus, to: OrderStatus): boolean {
  return NEXT_STATUS[from].includes(to);
}

export function orderNumber(createdAt: Date, sequence: number): string {
  const y = createdAt.getFullYear();
  const m = String(createdAt.getMonth() + 1).padStart(2, "0");
  const d = String(createdAt.getDate()).padStart(2, "0");
  return `ORD-${y}${m}${d}-${String(sequence).padStart(4, "0")}`;
}
