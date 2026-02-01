"use client";

import Link from "next/link";
import { LineChart, Mail, MapPin, Phone } from "lucide-react";
import { footerLinks } from "@/lib/data";
import { Github, Linkedin } from "lucide-react";
import { XIcon } from "@/components/icons";
import { useLanguage } from "@/context/language-context";


const icons: { [key: string]: React.ElementType } = {
  Mail,
  Phone,
  MapPin,
  Twitter: XIcon,
  Linkedin,
  Github
};

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Link href="/" className="flex items-center space-x-2">
              <LineChart className="h-7 w-7" />
              <span className="text-xl font-bold">StatWise</span>
            </Link>
            <p className="text-sm text-primary-foreground/70">
              {t('footerDescription')}
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-secondary mb-4">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              {footerLinks.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-secondary transition-colors">
                    {t(link.labelKey)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-secondary mb-4">{t('contactInfo')}</h3>
            <ul className="space-y-2">
              {footerLinks.contactInfo.map((info) => {
                const Icon = icons[info.icon];
                return (
                  <li key={info.textKey} className="flex items-start gap-2 text-sm text-primary-foreground/70">
                    <Icon className="h-4 w-4 mt-1 shrink-0" />
                    <span>{t(info.textKey)}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-secondary mb-4">{t('followUs')}</h3>
            <div className="flex space-x-4">
              {footerLinks.socialLinks.map((social) => {
                const Icon = icons[social.icon];
                return (
                  <Link key={social.icon} href={social.href} className="text-primary-foreground/70 hover:text-secondary transition-colors">
                    <Icon className="h-6 w-6" />
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-primary-foreground/10 text-center text-sm text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} StatWise. {t('footerRights')}</p>
        </div>
      </div>
    </footer>
  );
}
