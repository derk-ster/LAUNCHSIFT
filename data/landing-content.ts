import {
  Activity,
  Droplets,
  History,
  MessageCircle,
  Shield,
  TrendingUp,
  Users,
  Wallet,
  type LucideIcon,
} from "lucide-react";

export type SignalCategory = "Risk" | "Momentum" | "Confidence";

export interface SignalCard {
  id: string;
  name: string;
  description: string;
  category: SignalCategory;
  icon: LucideIcon;
}

export const signalCards: SignalCard[] = [
  {
    id: "liquidity",
    name: "Liquidity",
    description: "Measures how much capital is available to exit without extreme slippage.",
    category: "Risk",
    icon: Droplets,
  },
  {
    id: "holder-spread",
    name: "Holder Spread",
    description: "Checks whether supply is concentrated in a few wallets.",
    category: "Risk",
    icon: Users,
  },
  {
    id: "creator-history",
    name: "Creator History",
    description: "Reviews prior launches linked to the creator wallet.",
    category: "Risk",
    icon: History,
  },
  {
    id: "buyer-growth",
    name: "Buyer Growth",
    description: "Tracks how quickly unique buyers enter during observation.",
    category: "Momentum",
    icon: TrendingUp,
  },
  {
    id: "transaction-quality",
    name: "Transaction Quality",
    description: "Flags wash-like patterns and suspicious transaction bursts.",
    category: "Risk",
    icon: Shield,
  },
  {
    id: "social-activity",
    name: "Social Activity",
    description: "Summarizes early discussion volume and sentiment direction.",
    category: "Momentum",
    icon: MessageCircle,
  },
  {
    id: "tracked-wallets",
    name: "Tracked Wallets",
    description: "Notes when historically observed wallets enter a new launch.",
    category: "Momentum",
    icon: Wallet,
  },
  {
    id: "data-confidence",
    name: "Data Confidence",
    description: "Shows how complete the underlying sources were at scoring time.",
    category: "Confidence",
    icon: Activity,
  },
];

export const processSteps = [
  {
    number: "01",
    label: "DETECT",
    title: "Catch the launch early.",
    text: "A new token enters an observation queue as soon as it is detected.",
    signals: ["Launch detection", "Queue assignment", "Timestamp logging"],
  },
  {
    number: "02",
    label: "VERIFY",
    title: "Remove obvious danger first.",
    text: "Check liquidity, holder concentration, creator activity, token controls, and suspicious transaction patterns.",
    signals: ["Liquidity check", "Holder concentration", "Creator review"],
  },
  {
    number: "03",
    label: "COMPARE",
    title: "Measure real activity.",
    text: "Compare buyer growth, liquidity changes, social discussion, and tracked-wallet activity.",
    signals: ["Buyer growth", "Social volume", "Wallet entries"],
  },
  {
    number: "04",
    label: "ALERT",
    title: "Only surface useful findings.",
    text: "Send a Telegram alert when the data passes configured requirements.",
    signals: ["Threshold match", "Confidence gate", "Telegram delivery"],
  },
];

export interface HeroInsightCard {
  id: string;
  label: string;
  title: string;
  text: string;
  href: string;
}

export const heroInsightCards: HeroInsightCard[] = [
  {
    id: "observation",
    label: "Observation",
    title: "Watch the first 10–20 minutes.",
    text: "LaunchSift detects new activity immediately, then waits for enough data before scoring.",
    href: "/#how-it-works",
  },
  {
    id: "scoring",
    label: "Scoring",
    title: "Risk and momentum stay separate.",
    text: "A fast-growing launch can still carry risk. LaunchSift surfaces both sides clearly.",
    href: "/#signals",
  },
  {
    id: "liquidity",
    label: "Liquidity",
    title: "Measure exit depth early.",
    text: "Thin pools increase slippage risk. LaunchSift tracks liquidity before momentum builds.",
    href: "/dashboard/tokens",
  },
  {
    id: "holders",
    label: "Holders",
    title: "Check concentration first.",
    text: "Heavy top-holder supply is a common warning sign. LaunchSift flags it during observation.",
    href: "/dashboard/tokens/DemoMint5xYz6aBc7dEf8gHi9jK10mNo1pQr2sTu3vWx",
  },
  {
    id: "activity",
    label: "Activity",
    title: "Separate noise from buyers.",
    text: "Wash-like bursts can mimic demand. LaunchSift compares buyer growth to transaction quality.",
    href: "/dashboard/tokens",
  },
  {
    id: "social",
    label: "Social",
    title: "Track discussion volume.",
    text: "Early mentions can confirm interest or expose hype. LaunchSift summarizes both directions.",
    href: "/dashboard/tokens/DemoMint7xKp2nQwR4vKs8yTf3hJc6mB9aE1uG5iW2oP",
  },
  {
    id: "wallets",
    label: "Wallets",
    title: "Note tracked-wallet entries.",
    text: "Observed wallets entering a launch add context. LaunchSift logs them without overclaiming.",
    href: "/dashboard/wallets",
  },
  {
    id: "alerts",
    label: "Alerts",
    title: "Surface only useful findings.",
    text: "Telegram alerts fire when risk, momentum, and confidence pass your configured thresholds.",
    href: "/dashboard/alerts",
  },
];

export const statBlocks = [
  { value: "10–20", unit: "min", label: "Initial observation target" },
  { value: "2", unit: "", label: "Separate primary scores" },
  { value: "4", unit: "", label: "Main signal groups" },
  { value: "3", unit: "", label: "Private user seats" },
];

export const navLinks = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#signals", label: "Signals" },
  { href: "#dashboard-preview", label: "Dashboard" },
];
