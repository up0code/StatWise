"use client";

import { useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/context/language-context";

type CalcType = 'mean' | 'ttest' | 'correlation';

export default function Calculators() {
  const [activeTab, setActiveTab] = useState<CalcType>('mean');
  const [data1, setData1] = useState("12, 15, 18, 22, 24, 27, 30");
  const [data2, setData2] = useState("45, 50, 55, 60, 65, 70, 75");
  const [results, setResults] = useState<Record<string, string | number>>({});
  const { t } = useLanguage();

  const handleTabChange = (value: string) => {
    setActiveTab(value as CalcType);
    setResults({});
    if (value === 'mean') {
      setData1("12, 15, 18, 22, 24, 27, 30");
    } else if (value === 'ttest') {
      setData1("65, 68, 72, 75, 78, 80, 82, 85");
      setData2("70, 72, 74, 76, 78, 80, 82, 84");
    } else if (value === 'correlation') {
      setData1("1, 2, 3, 4, 5, 6, 7, 8, 9, 10");
      setData2("2, 4, 6, 8, 10, 12, 14, 16, 18, 20");
    }
  };

  const parseData = (input: string) => {
    return input.split(',').map(item => parseFloat(item.trim())).filter(item => !isNaN(item));
  };

  const calculate = () => {
    const d1 = parseData(data1);
    if (d1.length === 0) {
      alert("Please enter valid numeric data for the first dataset.");
      return;
    }

    const n1 = d1.length;
    const mean1 = d1.reduce((a, b) => a + b, 0) / n1;
    const variance1 = d1.reduce((a, b) => a + Math.pow(b - mean1, 2), 0) / (n1 > 1 ? n1 - 1 : 1);
    const sd1 = Math.sqrt(variance1);
    
    let newResults: Record<string, string | number> = {};
    newResults[t('calcSampleSize')] = n1;
    newResults[t('calcMean')] = mean1.toFixed(2);
    newResults[t('calcStdDev')] = sd1.toFixed(2);

    if (activeTab !== 'mean') {
      const d2 = parseData(data2);
      if (d2.length === 0) {
        alert("Please enter valid numeric data for the second dataset.");
        return;
      }
      const n2 = d2.length;
      const mean2 = d2.reduce((a, b) => a + b, 0) / n2;

      if (activeTab === 'ttest') {
        const variance2 = d2.reduce((a, b) => a + Math.pow(b - mean2, 2), 0) / (n2 > 1 ? n2 - 1 : 1);
        const pooledSD = Math.sqrt(((n1 - 1) * variance1 + (n2 - 1) * variance2) / (n1 + n2 - 2));
        const tStat = (mean1 - mean2) / (pooledSD * Math.sqrt(1/n1 + 1/n2));
        newResults[t('calcTStat')] = tStat.toFixed(3);
      } else if (activeTab === 'correlation') {
        if (n1 !== n2) {
          alert("Datasets must have the same number of values for correlation.");
          return;
        }
        let num = 0, den1 = 0, den2 = 0;
        for (let i = 0; i < n1; i++) {
          num += (d1[i] - mean1) * (d2[i] - mean2);
          den1 += Math.pow(d1[i] - mean1, 2);
          den2 += Math.pow(d2[i] - mean2, 2);
        }
        const correlation = num / Math.sqrt(den1 * den2);
        newResults[t('calcCorrelation')] = correlation.toFixed(3);
      }
    }
    setResults(newResults);
  };

  return (
    <section id="calculator" className="bg-muted/50">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('calculatorsTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <Card className="max-w-3xl mx-auto shadow-lg">
          <Tabs value={activeTab} onValueChange={handleTabChange} className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="mean">{t('calcTab1')}</TabsTrigger>
              <TabsTrigger value="ttest">{t('calcTab2')}</TabsTrigger>
              <TabsTrigger value="correlation">{t('calcTab3')}</TabsTrigger>
            </TabsList>
            <CardContent className="pt-6">
              <div className="space-y-4">
                <div>
                  <Label htmlFor="data1">{t('calcInputLabel')}</Label>
                  <Input id="data1" value={data1} onChange={(e) => setData1(e.target.value)} />
                </div>
                {activeTab !== 'mean' && (
                  <div>
                    <Label htmlFor="data2">{t('calcInput2Label', {tab: activeTab})}</Label>
                    <Input id="data2" value={data2} onChange={(e) => setData2(e.target.value)} />
                  </div>
                )}
                <Button onClick={calculate} className="w-full" variant="secondary">{t('calcButton')}</Button>
              </div>
              {Object.keys(results).length > 0 && (
                <div className="mt-6 p-4 bg-muted rounded-lg">
                  <h4 className="font-bold mb-2 text-base">{t('calcResultsTitle')}</h4>
                  <div className="grid grid-cols-2 gap-2">
                    {Object.entries(results).map(([key, value]) => (
                      <p key={key}><strong>{key}:</strong> {value}</p>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Tabs>
        </Card>
      </div>
    </section>
  );
}
