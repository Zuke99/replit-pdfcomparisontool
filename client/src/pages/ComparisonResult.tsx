import { Link, useParams } from "wouter";
import { ArrowLeft, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PDFPreviewBox } from "@/components/PDFPreviewBox";
import { DifferenceTable, type Difference } from "@/components/DifferenceTable";

// todo: remove mock functionality
const mockExtractedText1 = `PRODUCT SPECIFICATION SHEET

Product: Widget Pro
Version: 2.0
Date: October 2025

DIMENSIONS
Length: 10 cm
Width: 5 cm
Height: 3 cm

WEIGHT
Net Weight: 250g

MATERIALS
Primary: Aluminum Alloy
Secondary: ABS Plastic

PERFORMANCE
Max Load: 45 kg
Operating Temp: -10°C to 50°C

WARRANTY
Standard: 1 year`;

const mockExtractedText2 = `PRODUCT SPECIFICATION SHEET

Product: Widget Pro X
Version: 3.0
Date: November 2025

DIMENSIONS
Length: 12 cm
Width: 6 cm
Height: 4 cm

WEIGHT
Net Weight: 280g

MATERIALS
Primary: Aluminum Alloy
Secondary: ABS Plastic

PERFORMANCE
Max Load: 50 kg
Operating Temp: -20°C to 60°C

WARRANTY
Standard: 2 years
Extended: 5 years available`;

const mockDifferences: Difference[] = [
  { field: "Product Name", value1: "Widget Pro", value2: "Widget Pro X", type: "changed" },
  { field: "Version", value1: "2.0", value2: "3.0", type: "changed" },
  { field: "Date", value1: "October 2025", value2: "November 2025", type: "changed" },
  { field: "Length", value1: "10 cm", value2: "12 cm", type: "changed" },
  { field: "Width", value1: "5 cm", value2: "6 cm", type: "changed" },
  { field: "Height", value1: "3 cm", value2: "4 cm", type: "changed" },
  { field: "Net Weight", value1: "250g", value2: "280g", type: "changed" },
  { field: "Primary Material", value1: "Aluminum Alloy", value2: "Aluminum Alloy", type: "unchanged" },
  { field: "Secondary Material", value1: "ABS Plastic", value2: "ABS Plastic", type: "unchanged" },
  { field: "Max Load", value1: "45 kg", value2: "50 kg", type: "changed" },
  { field: "Operating Temp", value1: "-10°C to 50°C", value2: "-20°C to 60°C", type: "changed" },
  { field: "Standard Warranty", value1: "1 year", value2: "2 years", type: "changed" },
  { field: "Extended Warranty", value1: "", value2: "5 years available", type: "added" },
];

export default function ComparisonResult() {
  const params = useParams<{ id: string }>();

  const handleDownload = () => {
    console.log("Downloading comparison:", params.id);
  };

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="flex items-center justify-between gap-4 px-4 py-3">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="icon" data-testid="button-back">
                <ArrowLeft className="h-4 w-4" />
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <span className="text-lg font-semibold">Comparison Result</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button onClick={handleDownload} className="gap-2" data-testid="button-download-result">
              <Download className="h-4 w-4" />
              Download Comparison
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 p-6">
        <div className="mx-auto max-w-7xl space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <PDFPreviewBox
              fileName="Product_Spec_v2.pdf"
              extractedText={mockExtractedText1}
            />
            <PDFPreviewBox
              fileName="Product_Spec_v3.pdf"
              extractedText={mockExtractedText2}
            />
          </div>

          <div>
            <h2 className="mb-4 text-xl font-semibold">Differences Found</h2>
            <DifferenceTable
              differences={mockDifferences}
              file1Name="Product_Spec_v2.pdf"
              file2Name="Product_Spec_v3.pdf"
            />
          </div>

          <div className="flex justify-center pb-8">
            <Button
              size="lg"
              onClick={handleDownload}
              className="gap-2"
              data-testid="button-download-bottom"
            >
              <Download className="h-4 w-4" />
              Download Full Comparison Report
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
