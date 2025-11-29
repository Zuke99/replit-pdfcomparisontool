import { Link } from "wouter";
import { Eye, Download, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export interface Comparison {
  id: string;
  date: string;
  file1: string;
  file2: string;
  status: "completed" | "processing" | "failed";
}

interface ComparisonHistoryTableProps {
  comparisons: Comparison[];
  onDelete?: (id: string) => void;
  onDownload?: (id: string) => void;
}

export function ComparisonHistoryTable({
  comparisons,
  onDelete,
  onDownload,
}: ComparisonHistoryTableProps) {
  const getStatusBadge = (status: Comparison["status"]) => {
    switch (status) {
      case "completed":
        return <Badge variant="default">Completed</Badge>;
      case "processing":
        return <Badge variant="secondary">Processing</Badge>;
      case "failed":
        return <Badge variant="destructive">Failed</Badge>;
    }
  };

  if (comparisons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border border-dashed py-16">
        <p className="text-muted-foreground">No comparisons yet</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Upload two PDFs to get started
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Files</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {comparisons.map((comparison) => (
            <TableRow key={comparison.id} data-testid={`row-comparison-${comparison.id}`}>
              <TableCell className="text-sm text-muted-foreground">
                {comparison.date}
              </TableCell>
              <TableCell>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-medium">{comparison.file1}</span>
                  <span className="text-xs text-muted-foreground">vs</span>
                  <span className="text-sm font-medium">{comparison.file2}</span>
                </div>
              </TableCell>
              <TableCell>{getStatusBadge(comparison.status)}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-1">
                  {comparison.status === "completed" && (
                    <>
                      <Link href={`/comparison/${comparison.id}`}>
                        <Button
                          size="icon"
                          variant="ghost"
                          data-testid={`button-view-${comparison.id}`}
                        >
                          <Eye className="h-4 w-4" />
                        </Button>
                      </Link>
                      <Button
                        size="icon"
                        variant="ghost"
                        onClick={() => onDownload?.(comparison.id)}
                        data-testid={`button-download-${comparison.id}`}
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onDelete?.(comparison.id)}
                    data-testid={`button-delete-${comparison.id}`}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
