"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Github } from "lucide-react";
import { GoogleIcon } from "@/components/icons";
import { useAuth } from "@/context/auth-context";
import { FormEvent } from "react";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

export default function AuthDialog() {
  const { 
    isAuthDialogOpen, 
    setAuthDialogOpen, 
    authDialogTab, 
    setAuthDialogTab,
    login,
    signup
  } = useAuth();
  const { t } = useLanguage();

  const handleLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const role = formData.get("role") as string;
    // In a real app, you'd validate password
    login(email, role);
  };
  
  const handleSignup = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const role = formData.get("role") as string;
    // In a real app, you'd validate password, etc.
    signup(email, name, role);
  };


  return (
    <Dialog open={isAuthDialogOpen} onOpenChange={setAuthDialogOpen}>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-xl font-headline">
            {authDialogTab === 'login' ? t('loginTitle') : t('signupTitle')}
          </DialogTitle>
          <DialogDescription>
            {t('welcome')}
          </DialogDescription>
        </DialogHeader>
        <Tabs value={authDialogTab} onValueChange={(value) => setAuthDialogTab(value as 'login' | 'signup')} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">{t('loginTab')}</TabsTrigger>
            <TabsTrigger value="signup">{t('signupTab')}</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4 py-4">
              <div className="space-y-1">
                <Label htmlFor="login-email">{t('emailAddress')}</Label>
                <Input id="login-email" name="email" type="email" placeholder="you@example.com" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="login-password">{t('password')}</Label>
                <Input id="login-password" name="password" type="password" placeholder="Enter your password" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="login-role">{t('loginAs')}</Label>
                <Select name="role" defaultValue="user" required>
                  <SelectTrigger>
                    <SelectValue placeholder={t('selectLoginRole')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="user">{t('user')}</SelectItem>
                    <SelectItem value="admin">{t('admin')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Checkbox id="remember-me" />
                  <Label htmlFor="remember-me" className="text-sm font-normal">{t('rememberMe')}</Label>
                </div>
                <Link href="#" className="text-sm text-secondary hover:underline">{t('forgotPassword')}</Link>
              </div>
              <Button type="submit" className="w-full" variant="secondary">{t('login')}</Button>
              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">{t('orContinueWith')}</span>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <Button variant="outline">
                  <GoogleIcon className="mr-2 h-4 w-4" /> Google
                </Button>
                <Button variant="outline">
                  <Github className="mr-2 h-4 w-4" /> GitHub
                </Button>
              </div>
            </form>
          </TabsContent>

          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-4 py-4">
              <div className="space-y-1">
                <Label htmlFor="signup-name">{t('fullName')}</Label>
                <Input id="signup-name" name="name" placeholder="John Doe" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="signup-email">{t('emailAddress')}</Label>
                <Input id="signup-email" name="email" type="email" placeholder="you@example.com" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="signup-password">{t('password')}</Label>
                <Input id="signup-password" name="password" type="password" placeholder="Create a strong password" required />
              </div>
              <div className="space-y-1">
                <Label htmlFor="signup-role">{t('iAmA')}</Label>
                <Select name="role" required>
                  <SelectTrigger>
                    <SelectValue placeholder={t('selectRole')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="student">{t('student')}</SelectItem>
                    <SelectItem value="researcher">{t('researcher')}</SelectItem>
                    <SelectItem value="professional">{t('professional')}</SelectItem>
                    <SelectItem value="educator">{t('educator')}</SelectItem>
                    <SelectItem value="other">{t('other')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-center space-x-2">
                <Checkbox id="terms" required />
                <Label htmlFor="terms" className="text-sm font-normal">
                  {t('agreeTo')} <Link href="#" className="underline">{t('terms')}</Link> and <Link href="#" className="underline">{t('privacyPolicy')}</Link>.
                </Label>
              </div>
              <Button type="submit" className="w-full" variant="secondary">{t('createAccount')}</Button>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
