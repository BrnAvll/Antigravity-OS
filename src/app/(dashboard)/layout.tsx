import { Sidebar } from "@/components/layout/sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen bg-muted/20">
      <Sidebar />
      <div className="flex-1 overflow-x-hidden pt-16 md:pt-0">
        <main className="container mx-auto p-4 md:p-8">
          {children}
        </main>
      </div>
    </div>
  );
}
