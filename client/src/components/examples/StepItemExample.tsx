import { Upload } from "lucide-react";
import { StepItem } from "../StepItem";

export default function StepItemExample() {
  return (
    <StepItem
      step={1}
      icon={Upload}
      title="Upload Your PDFs"
      description="Simply drag and drop or select the two PDF files you want to compare."
    />
  );
}
