import { ComparisonHistoryTable, type Comparison } from "../ComparisonHistoryTable";

const mockComparisons: Comparison[] = [
  {
    id: "1",
    date: "Nov 29, 2025",
    file1: "Product_Spec_v2.pdf",
    file2: "Product_Spec_v3.pdf",
    status: "completed",
  },
  {
    id: "2",
    date: "Nov 28, 2025",
    file1: "Technical_Doc.pdf",
    file2: "Technical_Doc_Updated.pdf",
    status: "processing",
  },
  {
    id: "3",
    date: "Nov 27, 2025",
    file1: "Requirements_A.pdf",
    file2: "Requirements_B.pdf",
    status: "completed",
  },
];

export default function ComparisonHistoryTableExample() {
  return (
    <ComparisonHistoryTable
      comparisons={mockComparisons}
      onDelete={(id) => console.log("Delete:", id)}
      onDownload={(id) => console.log("Download:", id)}
    />
  );
}
