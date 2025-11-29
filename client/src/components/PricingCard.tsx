import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface PricingCardProps {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlighted?: boolean;
  buttonText?: string;
  onSelect?: () => void;
}

export function PricingCard({
  name,
  price,
  period,
  description,
  features,
  highlighted = false,
  buttonText = "Get Started",
  onSelect,
}: PricingCardProps) {
  return (
    <Card
      className={`relative flex flex-col ${
        highlighted ? "border-primary shadow-lg" : ""
      }`}
    >
      {highlighted && (
        <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
          Recommended
        </Badge>
      )}
      <CardHeader className="space-y-2 pb-4">
        <h3 className="text-xl font-semibold">{name}</h3>
        <p className="text-sm text-muted-foreground">{description}</p>
        <div className="flex items-baseline gap-1 pt-2">
          <span className="text-4xl font-bold">{price}</span>
          <span className="text-muted-foreground">{period}</span>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-6">
        <ul className="flex-1 space-y-3">
          {features.map((feature) => (
            <li key={feature} className="flex items-start gap-2">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span className="text-sm">{feature}</span>
            </li>
          ))}
        </ul>
        <Button
          className="w-full"
          variant={highlighted ? "default" : "outline"}
          onClick={onSelect}
          data-testid={`button-pricing-${name.toLowerCase()}`}
        >
          {buttonText}
        </Button>
      </CardContent>
    </Card>
  );
}
