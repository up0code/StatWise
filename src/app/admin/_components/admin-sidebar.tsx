"use client";

import Link from "next/link";
import {
  Gauge,
  Users,
  FileText,
  LineChart,
  BookOpen,
  Cog,
  BarChart3,
  Mail,
} from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export const adminNavLinks = [
  { href: "/admin", label: "Dashboard", icon: Gauge },
  { href: "/admin/users", label: "User Management", icon: Users },
  { href: "/admin/content", label: "Content Management", icon: FileText },
  { href: "/admin/submissions", label: "Submissions", icon: Mail },
  { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/admin/courses", label: "Course Management", icon: BookOpen },
  { href: "/admin/settings", label: "System Settings", icon: Cog },
];

export default function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden border-r bg-muted/40 md:block">
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-14 items-center border-b px-4 lg:h-[60px] lg:px-6">
          <Link href="/" className="flex items-center gap-2 font-semibold">
            <LineChart className="h-6 w-6" />
            <span className="">StatWise</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className="grid items-start px-2 text-sm font-medium lg:px-4">
            {adminNavLinks.map((link) => {
              const isActive = pathname.startsWith(link.href) && (link.href === "/admin" ? pathname.length === link.href.length : true) ;
              return (
                <Link
                  key={link.label}
                  href={link.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary",
                    isActive && "bg-muted text-primary"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>
    </aside>
  );
}
