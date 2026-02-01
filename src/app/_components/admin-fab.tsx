"use client";

import Link from "next/link";
import { Cog } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/auth-context";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export default function AdminFab() {
  const { user, loading } = useAuth();

  if (loading || user?.role !== 'admin') {
    return null;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            asChild
            className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-lg z-50"
            size="icon"
            variant="secondary"
          >
            <Link href="/admin">
              <Cog className="h-7 w-7" />
              <span className="sr-only">Admin Panel</span>
            </Link>
          </Button>
        </TooltipTrigger>
        <TooltipContent side="left">
          <p>Admin Panel</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
