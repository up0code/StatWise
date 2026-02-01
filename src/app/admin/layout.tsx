"use client";

import { AdminSearchProvider } from "@/context/admin-search-context";
import AdminHeader from "./_components/admin-header";
import AdminSidebar from "./_components/admin-sidebar";
import { useAuth } from "@/context/auth-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { LineChart } from "lucide-react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading) {
      if (!user || user.role !== 'admin') {
        router.push('/');
      }
    }
  }, [user, loading, router]);

  if (loading || !user || user.role !== 'admin') {
    // Basic loading skeleton to prevent flash of content
    return (
        <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
            <div className="hidden border-r bg-muted/40 md:block">
                <div className="flex h-full max-h-screen flex-col gap-2">
                    <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
                        <Link href="/" className="flex items-center gap-2 font-semibold">
                            <LineChart className="h-6 w-6" />
                            <span className="">StatWise</span>
                        </Link>
                    </div>
                    <div className="flex-1 p-4">
                        <div className="space-y-2">
                           {[...Array(7)].map((_, i) => (
                                <Skeleton key={i} className="h-9 w-full" />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex flex-col">
                 <header className="flex h-14 items-center gap-4 border-b bg-muted/40 px-4 lg:h-[60px] lg:px-6">
                    <Skeleton className="h-8 w-8 rounded-sm md:hidden" />
                    <div className="w-full flex-1">
                        <Skeleton className="h-9 md:w-2/3 lg:w-1/3" />
                    </div>
                    <Skeleton className="h-9 w-9" />
                    <Skeleton className="h-9 w-9 rounded-full" />
                 </header>
                 <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
                    <Skeleton className="h-8 w-48 mb-4" />
                    <Skeleton className="h-96 w-full" />
                 </main>
            </div>
      </div>
    );
  }

  return (
    <AdminSearchProvider>
      <div className="grid min-h-screen w-full md:grid-cols-[220px_1fr] lg:grid-cols-[280px_1fr]">
        <AdminSidebar />
        <div className="flex flex-col">
          <AdminHeader />
          <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    </AdminSearchProvider>
  );
}
