import { PricingCard } from "../PricingCard";

export default function PricingCardExample() {
  return (
    <PricingCard
      name="Pro"
      price="$19"
      period="/month"
      description="Perfect for growing teams"
      features={[
        "Unlimited comparisons",
        "AI-powered extraction",
        "Export to CSV, PDF",
        "Priority support",
        "API access",
      ]}
      highlighted
      onSelect={() => console.log("Pro plan selected")}
    />
  );
}
