import { PDFPreviewBox } from "../PDFPreviewBox";

const sampleExtractedText = `PRODUCT SPECIFICATION SHEET

Product: Widget Pro X
Version: 3.0
Date: November 2025

DIMENSIONS
Length: 12 cm
Width: 6 cm  
Height: 4 cm

MATERIALS
Primary: Aluminum Alloy
Secondary: ABS Plastic

PERFORMANCE
Max Load: 50 kg
Operating Temp: -20°C to 60°C`;

export default function PDFPreviewBoxExample() {
  return (
    <PDFPreviewBox
      fileName="Product_Spec_v3.pdf"
      extractedText={sampleExtractedText}
    />
  );
}
