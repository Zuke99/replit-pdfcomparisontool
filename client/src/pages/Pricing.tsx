import { useState } from "react";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const plans = [
  {
    name: "Free",
    monthlyPrice: 0,
    yearlyPrice: 0,
    description: "For occasional use and testing",
    features: [
      { name: "5 comparisons per month", included: true },
      { name: "Basic AI extraction", included: true },
      { name: "PDF export only", included: true },
      { name: "Email support", included: true },
      { name: "API access", included: false },
      { name: "Team collaboration", included: false },
      { name: "Priority support", included: false },
    ],
    highlighted: false,
    buttonText: "Get Started Free",
  },
  {
    name: "Pro",
    monthlyPrice: 19,
    yearlyPrice: 15,
    description: "For professionals and power users",
    features: [
      { name: "Unlimited comparisons", included: true },
      { name: "Advanced AI extraction", included: true },
      { name: "All export formats", included: true },
      { name: "Priority email support", included: true },
      { name: "API access", included: true },
      { name: "Team collaboration", included: false },
      { name: "Custom integrations", included: false },
    ],
    highlighted: true,
    buttonText: "Start Pro Trial",
  },
  {
    name: "Enterprise",
    monthlyPrice: 49,
    yearlyPrice: 39,
    description: "For teams and organizations",
    features: [
      { name: "Unlimited comparisons", included: true },
      { name: "Advanced AI extraction", included: true },
      { name: "All export formats", included: true },
      { name: "Dedicated support", included: true },
      { name: "API access", included: true },
      { name: "Team collaboration", included: true },
      { name: "Custom integrations", included: true },
    ],
    highlighted: false,
    buttonText: "Contact Sales",
  },
];

export default function Pricing() {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
                Simple, Transparent Pricing
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
                Choose the plan that best fits your needs. Upgrade or downgrade at any
                time.
              </p>

              <div className="mt-8 flex items-center justify-center gap-3">
                <Label
                  htmlFor="billing-toggle"
                  className={!isYearly ? "font-medium" : "text-muted-foreground"}
                >
                  Monthly
                </Label>
                <Switch
                  id="billing-toggle"
                  checked={isYearly}
                  onCheckedChange={setIsYearly}
                  data-testid="switch-billing-toggle"
                />
                <Label
                  htmlFor="billing-toggle"
                  className={isYearly ? "font-medium" : "text-muted-foreground"}
                >
                  Yearly
                </Label>
                {isYearly && (
                  <Badge variant="secondary" className="ml-2">
                    Save 20%
                  </Badge>
                )}
              </div>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {plans.map((plan) => {
                const price = isYearly ? plan.yearlyPrice : plan.monthlyPrice;
                const period = isYearly ? "/month, billed yearly" : "/month";

                return (
                  <Card
                    key={plan.name}
                    className={`relative flex flex-col ${
                      plan.highlighted ? "border-primary shadow-lg" : ""
                    }`}
                  >
                    {plan.highlighted && (
                      <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                        Most Popular
                      </Badge>
                    )}
                    <CardHeader className="space-y-2 pb-4">
                      <h3 className="text-xl font-semibold">{plan.name}</h3>
                      <p className="text-sm text-muted-foreground">{plan.description}</p>
                      <div className="flex items-baseline gap-1 pt-2">
                        <span className="text-4xl font-bold">
                          ${price}
                        </span>
                        <span className="text-sm text-muted-foreground">{period}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="flex flex-1 flex-col gap-6">
                      <ul className="flex-1 space-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature.name} className="flex items-start gap-2">
                            {feature.included ? (
                              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                            ) : (
                              <X className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground/50" />
                            )}
                            <span
                              className={`text-sm ${
                                feature.included ? "" : "text-muted-foreground"
                              }`}
                            >
                              {feature.name}
                            </span>
                          </li>
                        ))}
                      </ul>
                      <Button
                        className="w-full"
                        variant={plan.highlighted ? "default" : "outline"}
                        onClick={() => console.log(`Selected: ${plan.name}`)}
                        data-testid={`button-select-${plan.name.toLowerCase()}`}
                      >
                        {plan.buttonText}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
