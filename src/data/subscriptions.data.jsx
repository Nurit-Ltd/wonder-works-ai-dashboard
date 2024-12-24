import { subscription_plan_names } from "../constants/subscription.constant";

export const subscriptions = [
  {
    name: subscription_plan_names.smartInterviewHelper,
    price: 24,
    frequency: "month",
    description:
      "At WonderWorksAI, we provide simple and effective AI services to help you in your professional journey.",
    features: [
      "AI services to help you in your professional journey.",
      "Unlimited access to basic tools.",
      "Basic customer support.",
      "Access to community resources.",
      "Regular updates.",
    ],
    discount: 10,
  },
  {
    name: subscription_plan_names.bothPlan,
    price: 49,
    frequency: "month",
    description:
      "For professionals seeking advanced tools and personalized support.",
    features: [
      "AI services for professional applications.",
      "Access to advanced tools.",
      "Priority customer support.",
      "Exclusive webinars and events.",
      "Detailed analytics and reports.",
    ],
    label: "Best Value",
    labelColor: "bg-primary-linear",
    textColor: "text-white",
    discount: 25,
  },
  {
    name: subscription_plan_names.aiMeetingSupport,
    price: 99,
    frequency: "month",
    description:
      "Comprehensive AI services with premium features for enterprises.",
    features: [
      "Complete AI solutions for enterprise needs.",
      "Tailored support and onboarding.",
      "Access to all tools and services.",
      "Dedicated account manager.",
      "Custom integrations.",
    ],
    discount: 49,
  },
];
