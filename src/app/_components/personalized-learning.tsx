"use client";

import { useState } from "react";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { generateLearningPathAction } from "@/lib/actions";
import { type PersonalizedLearningPathOutput } from "@/ai/flows/personalized-learning-paths";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Book, CheckCircle, Clapperboard, FileText, Globe, Loader2, Rocket } from "lucide-react";
import Link from "next/link";
import { useLanguage } from "@/context/language-context";

const formSchema = z.object({
  statisticalBackground: z.string().min(10, {
    message: "Please provide more details about your background.",
  }),
  careerGoals: z.string().min(10, {
    message: "Please provide more details about your career goals.",
  }),
});

type FormValues = z.infer<typeof formSchema>;

export default function PersonalizedLearning() {
  const [learningPath, setLearningPath] = useState<PersonalizedLearningPathOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const { t } = useLanguage();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      statisticalBackground: "",
      careerGoals: "",
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setLearningPath(null);
    const result = await generateLearningPathAction(data);
    setIsLoading(false);

    if (result.success && result.data) {
      setLearningPath(result.data);
      toast({
        title: t('plSuccessToastTitle'),
        description: t('plSuccessToastDesc'),
      });
    } else {
      toast({
        variant: "destructive",
        title: t('plErrorToastTitle'),
        description: result.error || t('plErrorToastDesc'),
      });
    }
  };

  const getResourceTypeIcon = (type: string) => {
    switch (type) {
      case 'course': return <Clapperboard className="h-5 w-5 text-secondary" />;
      case 'book': return <Book className="h-5 w-5 text-secondary" />;
      case 'tutorial': return <FileText className="h-5 w-5 text-secondary" />;
      default: return <Globe className="h-5 w-5 text-secondary" />;
    }
  }

  return (
    <section id="learning-path" className="bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline flex items-center justify-center gap-3">
                <Rocket className="h-8 w-8 text-secondary" />
                {t('plTitle')}
            </h2>
            <p className="mt-4 max-w-2xl mx-auto text-base text-muted-foreground">
                {t('plSubtitle')}
            </p>
            <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>{t('plCardTitle')}</CardTitle>
                <CardDescription>{t('plCardDescription')}</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...form}>
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
                    <FormField
                      control={form.control}
                      name="statisticalBackground"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('plFormBackgroundLabel')}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder={t('plFormBackgroundPlaceholder')}
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="careerGoals"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>{t('plFormGoalsLabel')}</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder={t('plFormGoalsPlaceholder')}
                              className="min-h-[120px]"
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" disabled={isLoading} className="w-full" variant="secondary">
                      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      {isLoading ? t('plFormButtonLoading') : t('plFormButton')}
                    </Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>
          <div className="lg:col-span-3">
             {isLoading && (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-lg p-8">
                    <Loader2 className="h-12 w-12 text-secondary animate-spin" />
                    <p className="mt-4 text-lg font-semibold">{t('plLoadingTitle')}</p>
                    <p className="text-muted-foreground">{t('plLoadingSubtitle')}</p>
                </div>
            )}
            {learningPath && (
              <Card>
                <CardHeader>
                    <CardTitle className="text-xl font-headline">{t('plResultTitle')}</CardTitle>
                    <div className="flex flex-wrap gap-2 pt-2">
                        <Badge>{t('plResultDifficulty')}: {learningPath.overallDifficulty}</Badge>
                        <Badge>{t('plResultEstTime')}: {learningPath.estimatedCompletionTime}</Badge>
                    </div>
                </CardHeader>
                <CardContent>
                    <Accordion type="single" collapsible defaultValue="item-0" className="w-full">
                        {learningPath.learningPath.map((segment, index) => (
                            <AccordionItem value={`item-${index}`} key={index}>
                                <AccordionTrigger className="text-base">
                                    <div className="flex items-center gap-3">
                                        <div className="flex items-center justify-center h-8 w-8 rounded-full bg-secondary text-secondary-foreground font-bold text-sm">
                                            {index + 1}
                                        </div>
                                        <span>{segment.topic}</span>
                                    </div>
                                </AccordionTrigger>
                                <AccordionContent className="pl-4 border-l-2 border-secondary ml-4">
                                    <p className="text-sm text-muted-foreground mb-4 font-semibold">{t('plResultDuration')}: {segment.estimatedDuration}</p>
                                    <div className="space-y-4">
                                        {segment.resources.map((resource, rIndex) => (
                                            <Card key={rIndex} className="bg-background">
                                                <CardHeader className="flex flex-row items-start gap-4 space-y-0 p-4">
                                                    {getResourceTypeIcon(resource.type)}
                                                    <div className="flex-1">
                                                        <CardTitle className="text-sm">{resource.title}</CardTitle>
                                                        <CardDescription className="mt-1">{resource.description}</CardDescription>
                                                    </div>
                                                </CardHeader>
                                                <CardContent className="p-4 pt-0">
                                                    <Button asChild variant="link" className="p-0 h-auto">
                                                        <Link href={resource.url} target="_blank" rel="noopener noreferrer">
                                                            {t('plResultAccessResource')} <Globe className="ml-2 h-4 w-4" />
                                                        </Link>
                                                    </Button>
                                                </CardContent>
                                            </Card>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        ))}
                    </Accordion>
                </CardContent>
              </Card>
            )}
            {!isLoading && !learningPath && (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] bg-card rounded-lg p-8 text-center">
                    <Rocket className="h-12 w-12 text-muted-foreground" />
                    <p className="mt-4 text-lg font-semibold">{t('plInitialTitle')}</p>
                    <p className="text-muted-foreground">{t('plInitialSubtitle')}</p>
                </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
