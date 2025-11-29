import { FileText } from "lucide-react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

interface PDFPreviewBoxProps {
  fileName: string;
  extractedText?: string;
}

export function PDFPreviewBox({ fileName, extractedText }: PDFPreviewBoxProps) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="flex-row items-center gap-3 space-y-0 border-b pb-4">
        <FileText className="h-5 w-5 text-primary" />
        <span className="text-sm font-medium">{fileName}</span>
      </CardHeader>
      <CardContent className="flex-1 overflow-auto p-4">
        {extractedText ? (
          <div className="whitespace-pre-wrap text-sm text-muted-foreground">
            {extractedText}
          </div>
        ) : (
          <div className="flex h-full min-h-[200px] items-center justify-center">
            <div className="text-center">
              <FileText className="mx-auto mb-3 h-12 w-12 text-muted-foreground/50" />
              <p className="text-sm text-muted-foreground">PDF Preview</p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
