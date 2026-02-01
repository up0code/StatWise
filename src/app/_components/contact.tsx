"use client";

import { useActionState, useEffect, useRef } from "react";
import { useFormStatus } from "react-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { submitContactForm } from "@/lib/actions";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/context/language-context";

function SubmitButton() {
  const { pending } = useFormStatus();
  const { t } = useLanguage();
  return (
    <Button type="submit" className="w-full" disabled={pending} variant="secondary">
      {pending ? t('contactSendingButton') : t('contactSendButton')}
    </Button>
  );
}

export default function Contact() {
  const [state, formAction] = useActionState(submitContactForm, null);
  const { toast } = useToast();
  const formRef = useRef<HTMLFormElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    if (state?.message && typeof state.message === 'string') {
      toast({
        title: "Message Sent!",
        description: state.message,
      });
      formRef.current?.reset();
    }
  }, [state, toast]);
  
  return (
    <section id="contact">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('contactTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <Card className="max-w-2xl mx-auto p-0 shadow-lg">
          <CardContent className="p-6 sm:p-8">
            <form ref={formRef} action={formAction} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <Input name="name" placeholder={t('contactNamePlaceholder')} required />
                  {state?.message?.name && <p className="text-red-500 text-sm">{state.message.name[0]}</p>}
                </div>
                <div className="space-y-1">
                  <Input name="email" type="email" placeholder={t('contactEmailPlaceholder')} required />
                  {state?.message?.email && <p className="text-red-500 text-sm">{state.message.email[0]}</p>}
                </div>
              </div>
              <div className="space-y-1">
                 <Select name="inquiry" required>
                    <SelectTrigger>
                        <SelectValue placeholder={t('contactInquiryPlaceholder')} />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="consultation">{t('contactInquiry1')}</SelectItem>
                        <SelectItem value="training">{t('contactInquiry2')}</SelectItem>
                        <SelectItem value="collaboration">{t('contactInquiry3')}</SelectItem>
                        <SelectItem value="general">{t('contactInquiry4')}</SelectItem>
                    </SelectContent>
                </Select>
                {state?.message?.inquiry && <p className="text-red-500 text-sm">{state.message.inquiry[0]}</p>}
              </div>
              <div className="space-y-1">
                <Textarea name="message" placeholder={t('contactMessagePlaceholder')} rows={5} required />
                 {state?.message?.message && <p className="text-red-500 text-sm">{state.message.message[0]}</p>}
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
