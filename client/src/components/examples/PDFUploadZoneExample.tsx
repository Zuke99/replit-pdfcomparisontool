import { PDFUploadZone } from "../PDFUploadZone";

export default function PDFUploadZoneExample() {
  return (
    <PDFUploadZone
      label="First PDF"
      onFileSelect={(file) => console.log("File selected:", file.name)}
    />
  );
}
