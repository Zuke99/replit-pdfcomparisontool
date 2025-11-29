import { DifferenceTable, type Difference } from "../DifferenceTable";

const mockDifferences: Difference[] = [
  { field: "Product Name", value1: "Widget Pro", value2: "Widget Pro X", type: "changed" },
  { field: "Dimensions", value1: "10x5x3 cm", value2: "12x6x4 cm", type: "changed" },
  { field: "Weight", value1: "250g", value2: "280g", type: "changed" },
  { field: "Material", value1: "Aluminum", value2: "Aluminum", type: "unchanged" },
  { field: "Warranty", value1: "—", value2: "2 years", type: "added" },
  { field: "Legacy Support", value1: "Yes", value2: "—", type: "removed" },
];

export default function DifferenceTableExample() {
  return (
    <DifferenceTable
      differences={mockDifferences}
      file1Name="Old_Spec.pdf"
      file2Name="New_Spec.pdf"
    />
  );
}
