import { ArrowRight } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export interface Difference {
  field: string;
  value1: string;
  value2: string;
  type: "changed" | "added" | "removed" | "unchanged";
}

interface DifferenceTableProps {
  differences: Difference[];
  file1Name?: string;
  file2Name?: string;
}

export function DifferenceTable({
  differences,
  file1Name = "PDF 1",
  file2Name = "PDF 2",
}: DifferenceTableProps) {
  const getRowStyle = (type: Difference["type"]) => {
    switch (type) {
      case "changed":
        return "bg-yellow-500/10 dark:bg-yellow-500/5";
      case "added":
        return "bg-green-500/10 dark:bg-green-500/5";
      case "removed":
        return "bg-red-500/10 dark:bg-red-500/5";
      default:
        return "";
    }
  };

  const getTypeLabel = (type: Difference["type"]) => {
    switch (type) {
      case "changed":
        return (
          <span className="text-xs font-medium text-yellow-600 dark:text-yellow-500">
            Modified
          </span>
        );
      case "added":
        return (
          <span className="text-xs font-medium text-green-600 dark:text-green-500">
            Added
          </span>
        );
      case "removed":
        return (
          <span className="text-xs font-medium text-red-600 dark:text-red-500">
            Removed
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[200px]">Specification</TableHead>
            <TableHead>{file1Name}</TableHead>
            <TableHead className="w-[50px]" />
            <TableHead>{file2Name}</TableHead>
            <TableHead className="w-[100px] text-right">Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {differences.map((diff, index) => (
            <TableRow
              key={`${diff.field}-${index}`}
              className={getRowStyle(diff.type)}
              data-testid={`row-diff-${index}`}
            >
              <TableCell className="font-medium">{diff.field}</TableCell>
              <TableCell className="text-sm">{diff.value1 || "—"}</TableCell>
              <TableCell>
                {diff.type !== "unchanged" && (
                  <ArrowRight className="h-4 w-4 text-muted-foreground" />
                )}
              </TableCell>
              <TableCell className="text-sm">{diff.value2 || "—"}</TableCell>
              <TableCell className="text-right">{getTypeLabel(diff.type)}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
