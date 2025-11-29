import { Sparkles } from "lucide-react";
import { FeatureItem } from "../FeatureItem";

export default function FeatureItemExample() {
  return (
    <FeatureItem
      icon={Sparkles}
      title="AI-Powered Extraction"
      description="Automatically extract key specifications from your PDF documents using advanced AI technology."
    />
  );
}
