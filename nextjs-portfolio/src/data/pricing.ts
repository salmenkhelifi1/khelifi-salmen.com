import type { Faq } from "@/data/schema";

export const waysToWork = [
  { title: "Full project", text: "You have something to build and launch. We agree on the scope, the milestones and the payment schedule in one contract." },
  { title: "Monthly work", text: "Your product is live and needs regular features, repairs and maintenance. We agree on a monthly arrangement." },
  { title: "Advice or code review", text: "You need a second opinion on an architecture, a code base or a server problem before you spend more." },
];

export const more = ["Accounts, roles and permissions", "Payments, refunds and invoices", "Two mobile platforms plus an admin", "Moving data from an old system", "Several languages, especially right to left", "A design that does not exist yet"];
export const less = ["One clear user and one main task", "A finished design or a reference you like", "Sign-in with a known provider", "Content and photos ready on day one", "One person who can decide", "A first version without the nice extras"];

export const pricingFaqs: Faq[] = [
  {
    question: "Why is there no price list?",
    answer: "Because it would be wrong for most people. A booking page for one person and a booking system for ten staff members have the same name and very different work behind them. You get a price for your project, in writing, before anything starts.",
  },
  {
    question: "What do I need before the call?",
    answer: "A few sentences are enough: who it is for, what they should be able to do, and what exists today. If you know your budget and your date, tell me. It helps me suggest a scope that fits.",
  },
  {
    question: "How is payment organised?",
    answer: "By milestones. The proposal lists each milestone, what you receive and the amount. We agree on that schedule in the contract before the work starts.",
  },
  {
    question: "Is the first call free?",
    answer: "Yes. It is 30 minutes and you do not have to commit to anything.",
  },
];
