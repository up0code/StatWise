"use client";

import Link from "next/link";
import {
  LineChart,
  Search,
  Menu,
  User,
  Cog,
  Book,
  LogOut,
  UserCog,
  X,
  Gauge,
  Users,
  FileText,
  LineChart as AnalyticsIcon,
  ChevronDown,
  Globe,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { useState } from "react";
import { navLinks } from "@/lib/data";
import { useAuth } from "@/context/auth-context";
import AuthDialog from "./auth-dialog";
import { useLanguage } from "@/context/language-context";
import { ThemeToggle } from "./theme-toggle";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

export default function Header() {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, loading, logout, setAuthDialogOpen, setAuthDialogTab } = useAuth();
  const { setLanguage, t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const handleLoginClick = () => {
    setAuthDialogTab('login');
    setAuthDialogOpen(true);
  };

  const handleSignupClick = () => {
    setAuthDialogTab('signup');
    setAuthDialogOpen(true);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const term = searchTerm.trim().toLowerCase();
    if (!term) return;

    const sections = navLinks.map(link => ({
      id: link.href.split('#')[1],
      label: t(link.labelKey).toLowerCase()
    }));

    const foundSection = sections.find(section => section.label.includes(term));
    
    if (foundSection?.id) {
      const element = document.getElementById(foundSection.id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
        setSearchTerm('');
        return;
      }
    }

    toast({
      variant: "destructive",
      title: "Not Found",
      description: `Could not find a section matching "${searchTerm}".`
    });
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full border-b border-primary-foreground/10 bg-primary text-primary-foreground shadow-sm">
        <div className="container flex h-16 items-center space-x-4 sm:justify-between sm:space-x-0">
          <div className="flex gap-6 md:gap-10">
            <Link href="/" className="flex items-center space-x-2">
              <LineChart className="h-6 w-6" />
              <span className="inline-block font-bold">StatWise</span>
            </Link>
            <nav className="hidden items-center gap-6 md:flex">
              {navLinks.slice(0, 3).map((link) => (
                <Link
                  key={link.href}
                  href={link.href.startsWith('/#') ? `/${link.href}` : link.href}
                  className="text-sm font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground"
                >
                  {t(link.labelKey)}
                </Link>
              ))}
               <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-1 text-sm font-medium text-primary-foreground/80 transition-colors hover:text-primary-foreground focus:outline-none">
                  {t('more')}
                  <ChevronDown className="h-4 w-4" />
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  {navLinks.slice(3).map((link) => (
                    <DropdownMenuItem key={link.href} asChild>
                       <Link href={link.href.startsWith('/#') ? `/${link.href}` : link.href}>{t(link.labelKey)}</Link>
                    </DropdownMenuItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </nav>
          </div>

          <div className="flex flex-1 items-center justify-end space-x-2">
            <form onSubmit={handleSearch} className="hidden w-full max-w-sm items-center space-x-2 md:flex">
              <Input
                type="search"
                placeholder={t('searchPlaceholder')}
                className="bg-primary-foreground/10 text-primary-foreground placeholder:text-primary-foreground/70 border-primary-foreground/20"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <Button type="submit" size="sm" variant="secondary">
                <Search className="h-4 w-4" />
              </Button>
            </form>
            
            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="hover:bg-primary-foreground/10 hover:text-primary-foreground">
                  <Globe className="h-5 w-5" />
                  <span className="sr-only">{t('selectLanguage')}</span>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onSelect={() => setLanguage('en')}>English</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('fr')}>Français</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => setLanguage('rw')}>Kinyarwanda</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {loading ? (
              <Skeleton className="h-8 w-8 rounded-full" />
            ) : user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="secondary"
                    className="relative h-8 w-8 rounded-full"
                  >
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="text-sm font-medium leading-none">{user.name}</p>
                      <p className="text-xs leading-none text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {user.role === 'admin' && (
                     <DropdownMenuItem asChild>
                       <Link href="/admin">
                         <Gauge className="mr-2 h-4 w-4" />
                         <span>{t('adminPanel')}</span>
                       </Link>
                     </DropdownMenuItem>
                  )}
                  <DropdownMenuItem asChild>
                    <Link href="/settings">
                       <UserCog className="mr-2 h-4 w-4" />
                       <span>{t('settings')}</span>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Book className="mr-2 h-4 w-4" />
                    <span>{t('myCourses')}</span>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    <span>{t('logout')}</span>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <div className="hidden items-center space-x-2 md:flex">
                <Button variant="ghost" onClick={handleLoginClick} className="hover:bg-primary-foreground/10 hover:text-primary-foreground">{t('login')}</Button>
              </div>
            )}

            <div className="md:hidden">
              <Sheet open={isMobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                <SheetTrigger asChild>
                  <Button variant="ghost" className="hover:bg-primary-foreground/10">
                    <Menu className="h-6 w-6" />
                    <span className="sr-only">{t('toggleMenu')}</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left">
                  <SheetHeader>
                    <SheetTitle>
                        <Link href="/" className="flex items-center space-x-2">
                          <LineChart className="h-6 w-6" />
                          <span className="inline-block font-bold">StatWise</span>
                        </Link>
                    </SheetTitle>
                  </SheetHeader>
                  <div className="flex flex-col h-full py-4">
                    <nav className="flex flex-col gap-4 mb-auto">
                      {navLinks.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href.startsWith('/#') ? `/${link.href}` : link.href}
                          className="text-lg font-medium"
                          onClick={() => setMobileMenuOpen(false)}
                        >
                          {t(link.labelKey)}
                        </Link>
                      ))}
                    </nav>
                      {!loading && !user && (
                      <div className="flex flex-col gap-2 mt-4">
                        <Button variant="outline" onClick={() => { handleLoginClick(); setMobileMenuOpen(false); }}>{t('login')}</Button>
                      </div>
                    )}
                  </div>
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
      {!loading && <AuthDialog />}
    </>
  );
}
