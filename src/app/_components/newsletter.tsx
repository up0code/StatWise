"use client";

import { useActionState, useEffect } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { subscribeToNewsletter } from "@/lib/actions";
import { useLanguage } from "@/context/language-context";

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLanguage();

  return (
    <Button type="submit" className="w-full" disabled={pending} variant="secondary">
      {pending ? t('contactSendingButton') : t('newsletterSubscribeButton')}
    </Button>
  );
}

export default function Newsletter() {
  const [state, formAction] = useActionState(subscribeToNewsletter, null);
  const { toast } = useToast();
  const { t } = useLanguage();

  useEffect(() => {
    if (state?.message && !state.message.email && !state.message.interest) {
      toast({
        title: "Subscribed!",
        description: state.message as string,
      });
    }
  }, [state, toast]);

  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('newsletterTitle')}
          </h2>
          <p className="mt-4 text-base text-primary-foreground/80">
            {t('newsletterSubtitle')}
          </p>
          <form action={formAction} className="mt-8 max-w-lg mx-auto space-y-4">
            <Input
              type="email"
              name="email"
              placeholder={t('newsletterEmailPlaceholder')}
              required
              className="bg-primary-foreground/10 text-primary-foreground placeholder:text-muted-foreground/80 border-0"
            />
            {state?.message?.email && <p className="text-red-400 text-sm">{state.message.email[0]}</p>}
            <Select name="interest" required>
              <SelectTrigger className="w-full bg-primary-foreground/10 text-primary-foreground border-0">
                <SelectValue placeholder={t('newsletterInterestPlaceholder')} />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="healthcare">{t('newsletterInterest1')}</SelectItem>
                <SelectItem value="business">{t('newsletterInterest2')}</SelectItem>
                <SelectItem value="research">{t('newsletterInterest3')}</SelectItem>
                <SelectItem value="engineering">{t('newsletterInterest4')}</SelectItem>
                <SelectItem value="social">{t('newsletterInterest5')}</SelectItem>
              </SelectContent>
            </Select>
            {state?.message?.interest && <p className="text-red-400 text-sm">{state.message.interest[0]}</p>}
            <SubmitButton />
          </form>
        </div>
      </div>
    </section>
  );
}
