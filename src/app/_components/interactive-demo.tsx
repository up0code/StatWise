"use client";

import { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { useLanguage } from '@/context/language-context';

interface DataPoint {
  x: number;
  y: number;
}

export default function InteractiveDemo() {
  const [sampleSize, setSampleSize] = useState(100);
  const [noiseLevel, setNoiseLevel] = useState(30);
  const [correlationStrength, setCorrelationStrength] = useState(70);
  const [data, setData] = useState<DataPoint[]>([]);
  const [stats, setStats] = useState({ rSquared: 0, correlation: 0, pValue: 0 });
  const { t } = useLanguage();

  const generateData = useMemo(() => () => {
    const newData: DataPoint[] = [];
    const xValues: number[] = [];
    const yValues: number[] = [];
    const noise = noiseLevel / 100;
    const correlation = correlationStrength / 100;

    for (let i = 0; i < sampleSize; i++) {
      const x = Math.random() * 100;
      const error = (Math.random() - 0.5) * noise * 100;
      const y = correlation * x * 0.8 + 20 + error;
      newData.push({ x, y });
      xValues.push(x);
      yValues.push(y);
    }

    setData(newData);

    // Calculate stats
    const n = xValues.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0, sumY2 = 0;
    for (let i = 0; i < n; i++) {
      sumX += xValues[i];
      sumY += yValues[i];
      sumXY += xValues[i] * yValues[i];
      sumX2 += xValues[i] * xValues[i];
      sumY2 += yValues[i] * yValues[i];
    }
    const num = n * sumXY - sumX * sumY;
    const den = Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
    const calculatedCorrelation = den === 0 ? 0 : num / den;
    const rSquared = calculatedCorrelation * calculatedCorrelation;
    const pValue = Math.exp(-Math.abs(calculatedCorrelation) * n / 10);

    setStats({ rSquared, correlation: calculatedCorrelation, pValue });
  }, [sampleSize, noiseLevel, correlationStrength]);

  useEffect(() => {
    generateData();
  }, [generateData]);

  return (
    <section id="visualization" className="bg-card">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl font-headline">
            {t('demoTitle')}
          </h2>
          <div className="mt-4 h-1 w-24 bg-secondary mx-auto rounded-full" />
        </div>
        <Card className="shadow-lg">
          <div className="grid md:grid-cols-3">
            <div className="md:col-span-1 p-6 border-b md:border-b-0 md:border-r">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="font-headline">{t('demoCardTitle')}</CardTitle>
              </CardHeader>
              <CardContent className="p-0 space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="sample-slider">{t('demoSampleSize')}: {sampleSize}</Label>
                  <Slider id="sample-slider" value={[sampleSize]} onValueChange={(val) => setSampleSize(val[0])} min={50} max={500} step={10} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="noise-slider">{t('demoNoiseLevel')}: {(noiseLevel/100).toFixed(2)}</Label>
                  <Slider id="noise-slider" value={[noiseLevel]} onValueChange={(val) => setNoiseLevel(val[0])} min={0} max={100} step={1} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="correlation-slider">{t('demoCorrelationStrength')}: {(correlationStrength/100).toFixed(2)}</Label>
                  <Slider id="correlation-slider" value={[correlationStrength]} onValueChange={(val) => setCorrelationStrength(val[0])} min={10} max={90} step={1} />
                </div>
                <Button onClick={generateData} className="w-full" variant="secondary">{t('demoGenerateButton')}</Button>
              </CardContent>
            </div>
            <div className="md:col-span-2 p-6">
              <div className="w-full h-[400px]">
                <ResponsiveContainer width="100%" height="100%">
                  <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis type="number" dataKey="x" name="X" label={{ value: t('demoXAxis'), position: 'insideBottom', offset: -10 }} />
                    <YAxis type="number" dataKey="y" name="Y" label={{ value: t('demoYAxis'), angle: -90, position: 'insideLeft' }} />
                    <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                    <Scatter name={t('demoTooltipName')} data={data} fill="hsl(var(--secondary))" />
                  </ScatterChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-4 text-center">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">{t('demoR2')}</p>
                  <p className="text-lg font-bold">{stats.rSquared.toFixed(3)}</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">{t('demoCorrelation')}</p>
                  <p className="text-lg font-bold">{stats.correlation.toFixed(3)}</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm font-medium text-muted-foreground">{t('demoPValue')}</p>
                  <p className="text-lg font-bold">{stats.pValue.toFixed(4)}</p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
}
