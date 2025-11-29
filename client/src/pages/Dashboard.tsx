import { useState } from "react";
import { Link, useLocation } from "wouter";
import {
  FileText,
  LayoutDashboard,
  History,
  Settings,
  Plus,
  LogOut,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarFooter,
} from "@/components/ui/sidebar";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ThemeToggle } from "@/components/ThemeToggle";
import { PDFUploadZone } from "@/components/PDFUploadZone";
import {
  ComparisonHistoryTable,
  type Comparison,
} from "@/components/ComparisonHistoryTable";

const navItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
  { icon: History, label: "History", href: "/dashboard" },
  { icon: Settings, label: "Settings", href: "/dashboard" },
];

// todo: remove mock functionality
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
    status: "completed",
  },
  {
    id: "3",
    date: "Nov 27, 2025",
    file1: "Requirements_A.pdf",
    file2: "Requirements_B.pdf",
    status: "completed",
  },
  {
    id: "4",
    date: "Nov 26, 2025",
    file1: "Manual_EN.pdf",
    file2: "Manual_EN_v2.pdf",
    status: "processing",
  },
];

export default function Dashboard() {
  const [location] = useLocation();
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [comparisons, setComparisons] = useState<Comparison[]>(mockComparisons);
  const [file1, setFile1] = useState<File | null>(null);
  const [file2, setFile2] = useState<File | null>(null);

  const handleDelete = (id: string) => {
    setComparisons(comparisons.filter((c) => c.id !== id));
    console.log("Deleted comparison:", id);
  };

  const handleDownload = (id: string) => {
    console.log("Downloading comparison:", id);
  };

  const handleCompare = () => {
    if (file1 && file2) {
      // todo: remove mock functionality - implement actual comparison
      const newComparison: Comparison = {
        id: String(Date.now()),
        date: new Date().toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
          year: "numeric",
        }),
        file1: file1.name,
        file2: file2.name,
        status: "processing",
      };
      setComparisons([newComparison, ...comparisons]);
      setUploadModalOpen(false);
      setFile1(null);
      setFile2(null);
      console.log("Starting comparison...");
    }
  };

  const style = {
    "--sidebar-width": "16rem",
    "--sidebar-width-icon": "3rem",
  };

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <Sidebar>
          <SidebarHeader className="border-b px-4 py-3">
            <Link href="/" className="flex items-center gap-2" data-testid="link-dashboard-logo">
              <FileText className="h-6 w-6 text-primary" />
              <span className="text-lg font-semibold">PDFCompare</span>
            </Link>
          </SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarGroupLabel>Navigation</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {navItems.map((item) => (
                    <SidebarMenuItem key={item.label}>
                      <SidebarMenuButton
                        asChild
                        isActive={location === item.href}
                      >
                        <Link href={item.href} data-testid={`link-sidebar-${item.label.toLowerCase()}`}>
                          <item.icon className="h-4 w-4" />
                          <span>{item.label}</span>
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
          <SidebarFooter className="border-t p-4">
            <Button variant="ghost" className="w-full justify-start gap-2">
              <LogOut className="h-4 w-4" />
              Sign Out
            </Button>
          </SidebarFooter>
        </Sidebar>

        <div className="flex flex-1 flex-col overflow-hidden">
          <header className="flex items-center justify-between gap-4 border-b px-4 py-3">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <nav className="text-sm text-muted-foreground">
                <span className="text-foreground font-medium">Dashboard</span>
              </nav>
            </div>
            <div className="flex items-center gap-2">
              <ThemeToggle />
              <Button
                onClick={() => setUploadModalOpen(true)}
                className="gap-2"
                data-testid="button-upload-pdfs"
              >
                <Plus className="h-4 w-4" />
                Upload PDFs
              </Button>
            </div>
          </header>

          <main className="flex-1 overflow-auto p-6">
            <div className="mx-auto max-w-6xl">
              <div className="mb-6">
                <h1 className="text-2xl font-bold">Your Comparisons</h1>
                <p className="mt-1 text-muted-foreground">
                  View and manage your PDF comparison history
                </p>
              </div>

              <ComparisonHistoryTable
                comparisons={comparisons}
                onDelete={handleDelete}
                onDownload={handleDownload}
              />
            </div>
          </main>
        </div>
      </div>

      <Dialog open={uploadModalOpen} onOpenChange={setUploadModalOpen}>
        <DialogContent className="sm:max-w-xl">
          <DialogHeader>
            <DialogTitle>Compare PDFs</DialogTitle>
            <DialogDescription>
              Upload two PDF spec sheets to compare them side by side.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <PDFUploadZone
              label="First PDF"
              onFileSelect={setFile1}
            />
            <PDFUploadZone
              label="Second PDF"
              onFileSelect={setFile2}
            />
          </div>
          <div className="flex justify-end gap-3">
            <Button
              variant="outline"
              onClick={() => setUploadModalOpen(false)}
              data-testid="button-cancel-upload"
            >
              Cancel
            </Button>
            <Button
              onClick={handleCompare}
              disabled={!file1 || !file2}
              data-testid="button-start-compare"
            >
              Start Comparison
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </SidebarProvider>
  );
}
