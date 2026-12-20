import { links } from "./links.ts";

export type BuyPlan = {
  key: "solo" | "team";
  name: string;
  amountUsd: number;
  seats: number;
  support: string;
};

// Display data only. Polar's product configuration determines the charge.
export const paidPlans: BuyPlan[] = [
  { key: "solo", name: "Solo", amountUsd: 120, seats: 1, support: "Email support" },
  { key: "team", name: "Team", amountUsd: 999, seats: 10, support: "Priority support queue" },
];

export const priceLabel = (plan: BuyPlan) => `$${plan.amountUsd.toLocaleString("en-US")}`;
export const seatLabel = (plan: BuyPlan) =>
  `${plan.seats} developer ${plan.seats === 1 ? "seat" : "seats"}`;

export const pricing = {
  footnote: "Prices in USD, before applicable tax. Paid plans renew annually until cancelled.",
  plans: [
    {
      name: "Community", price: "$0", seats: "MIT license", includes: "Full core grid",
      support: "Community support", action: "View on GitHub", href: links.github,
    },
    ...paidPlans.map(plan => ({
      name: plan.name, price: priceLabel(plan), seats: seatLabel(plan),
      includes: "All pro plugins and editors", support: plan.support,
      action: `View ${plan.name}`, href: `${links.buy}#${plan.key}`,
    })),
    {
      name: "Enterprise", price: "Custom", seats: "Unlimited seats", includes: "Custom licensing",
      support: "Dedicated support and SLA", action: "Explore Enterprise", href: links.enterprise,
    },
  ],
};

export const buy = {
  title: "Buy ZenGrid",
  description: "Both licenses include all pro plugins and editors, plus one year of updates. Choose by developer count and support level.",
  plans: paidPlans,
  seatNote: "Only developers building with ZenGrid need seats. For a different seat count or a service level agreement,",
  trustNote: "Payment details are entered only on Polar. 14-day refund policy.",
};
