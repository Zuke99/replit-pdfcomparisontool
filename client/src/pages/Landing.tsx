import { Link } from "wouter";
import { Upload, Sparkles, FileCheck, Download, GitCompare, Table2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FeatureItem } from "@/components/FeatureItem";
import { StepItem } from "@/components/StepItem";
import { PricingCard } from "@/components/PricingCard";
import heroImage from "@assets/generated_images/pdf_comparison_interface_mockup.png";

const steps = [
  {
    icon: Upload,
    title: "Upload Your PDFs",
    description: "Drag and drop or select the two PDF spec sheets you want to compare.",
  },
  {
    icon: GitCompare,
    title: "AI Comparison",
    description: "Our AI extracts specifications and highlights every difference automatically.",
  },
  {
    icon: Download,
    title: "Export Results",
    description: "Download your comparison as a clean table or share it with your team.",
  },
];

const features = [
  {
    icon: Sparkles,
    title: "AI-Powered Extraction",
    description:
      "Advanced AI automatically extracts and structures specifications from any PDF format.",
  },
  {
    icon: FileCheck,
    title: "Difference Highlighting",
    description:
      "Visual highlighting shows exactly what changed, what was added, and what was removed.",
  },
  {
    icon: Table2,
    title: "Comparison Table Export",
    description:
      "Export your comparison results as a clean table in PDF, CSV, or Excel format.",
  },
];

const pricingPlans = [
  {
    name: "Free",
    price: "$0",
    period: "/month",
    description: "For occasional use",
    features: ["5 comparisons/month", "Basic AI extraction", "PDF export"],
    highlighted: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For professionals",
    features: [
      "Unlimited comparisons",
      "Advanced AI extraction",
      "All export formats",
      "Priority support",
      "API access",
    ],
    highlighted: true,
  },
  {
    name: "Enterprise",
    price: "$49",
    period: "/month",
    description: "For teams",
    features: [
      "Everything in Pro",
      "Team collaboration",
      "Custom integrations",
      "Dedicated support",
      "SSO authentication",
    ],
    highlighted: false,
  },
];

export default function Landing() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <section className="relative overflow-hidden py-16 md:py-24 lg:py-32">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
                Stop Manually Comparing PDF Specs.{" "}
                <span className="text-primary">Upload. Compare. Decide.</span>
              </h1>
              <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
                A simple tool to compare PDF spec sheets, highlight differences, and
                export your results.
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <Link href="/dashboard">
                  <Button size="lg" data-testid="button-cta-compare">
                    Compare PDFs Now
                  </Button>
                </Link>
                <a href="#how-it-works">
                  <Button size="lg" variant="outline" data-testid="button-cta-how">
                    See How It Works
                  </Button>
                </a>
              </div>
            </div>

            <div className="mt-16 overflow-hidden rounded-xl border shadow-lg">
              <img
                src={heroImage}
                alt="PDF Comparison Tool Interface"
                className="w-full"
              />
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-t bg-muted/30 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold md:text-4xl">How It Works</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Compare your PDFs in three simple steps
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-12">
              {steps.map((step, index) => (
                <StepItem
                  key={step.title}
                  step={index + 1}
                  icon={step.icon}
                  title={step.title}
                  description={step.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="features" className="border-t py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold md:text-4xl">Powerful Features</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Everything you need to compare PDF specifications efficiently
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {features.map((feature) => (
                <FeatureItem
                  key={feature.title}
                  icon={feature.icon}
                  title={feature.title}
                  description={feature.description}
                />
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="border-t bg-muted/30 py-16 md:py-24">
          <div className="mx-auto max-w-7xl px-4 md:px-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold md:text-4xl">Simple Pricing</h2>
              <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
                Choose the plan that fits your needs
              </p>
            </div>
            <div className="mt-12 grid gap-6 md:grid-cols-3">
              {pricingPlans.map((plan) => (
                <PricingCard
                  key={plan.name}
                  name={plan.name}
                  price={plan.price}
                  period={plan.period}
                  description={plan.description}
                  features={plan.features}
                  highlighted={plan.highlighted}
                  onSelect={() => console.log(`Selected: ${plan.name}`)}
                />
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
