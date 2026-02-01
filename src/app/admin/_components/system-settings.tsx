"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppearance } from "@/context/appearance-context";
import { useToast } from "@/hooks/use-toast";

function AppearanceSettings() {
    const { appearance, setAppearance, resetAppearance } = useAppearance();
    const { toast } = useToast();

    const handleColorChange = (colorName: keyof typeof appearance.colors, value: string) => {
        setAppearance({
            ...appearance,
            colors: {
                ...appearance.colors,
                [colorName]: value,
            },
        });
    };

    const handleFontSizeChange = (value: 'small' | 'normal' | 'large') => {
        setAppearance({
            ...appearance,
            fontSize: value,
        });
    };
    
    const handleSave = () => {
        toast({
            title: "Appearance Saved",
            description: "Your new appearance settings have been saved.",
        });
    }

    const handleReset = () => {
        resetAppearance();
        toast({
            title: "Appearance Reset",
            description: "Appearance has been reset to default.",
        });
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Appearance</CardTitle>
                <CardDescription>
                    Customize the look and feel of your website. Custom colors only apply to the light theme.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="space-y-2">
                    <Label>Primary Color (HSL)</Label>
                    <Input value={appearance.colors.primary} onChange={(e) => handleColorChange('primary', e.target.value)} placeholder="e.g., 210 29% 24%" />
                </div>
                <div className="space-y-2">
                    <Label>Secondary Color (HSL)</Label>
                    <Input value={appearance.colors.secondary} onChange={(e) => handleColorChange('secondary', e.target.value)} placeholder="e.g., 204 64% 53%" />
                </div>
                <div className="space-y-2">
                    <Label>Background Color (HSL)</Label>
                    <Input value={appearance.colors.background} onChange={(e) => handleColorChange('background', e.target.value)} placeholder="e.g., 220 17% 95%" />
                </div>
                <div className="space-y-2">
                    <Label>Global Font Size</Label>
                    <Select value={appearance.fontSize} onValueChange={(v) => handleFontSizeChange(v as any)}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a size" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="small">Small</SelectItem>
                            <SelectItem value="normal">Normal</SelectItem>
                            <SelectItem value="large">Large</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </CardContent>
            <CardFooter className="gap-2">
                <Button variant="secondary" onClick={handleSave}>Save Changes</Button>
                <Button variant="outline" onClick={handleReset}>Reset to Defaults</Button>
            </CardFooter>
        </Card>
    );
}

export default function SystemSettings() {
    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">System Settings</h1>
            </div>

            <Tabs defaultValue="general">
                <TabsList className="grid w-full grid-cols-4 mb-6">
                    <TabsTrigger value="general">General</TabsTrigger>
                    <TabsTrigger value="appearance">Appearance</TabsTrigger>
                    <TabsTrigger value="api">API & Integrations</TabsTrigger>
                    <TabsTrigger value="advanced">Advanced</TabsTrigger>
                </TabsList>
                <TabsContent value="general">
                    <Card>
                        <CardHeader>
                            <CardTitle>General Settings</CardTitle>
                            <CardDescription>Manage basic settings for your platform.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="space-y-1">
                                <Label htmlFor="site-name">Site Name</Label>
                                <Input id="site-name" defaultValue="StatWise" />
                            </div>
                            <div className="space-y-1">
                                <Label htmlFor="default-language">Default Language</Label>
                                <Select defaultValue="en">
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select a language" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        <SelectItem value="en">English</SelectItem>
                                        <SelectItem value="fr">Français</SelectItem>
                                        <SelectItem value="rw">Kinyarwanda</SelectItem>
                                    </SelectContent>
                                </Select>
                            </div>
                            <div className="flex items-center space-x-2 pt-2">
                                <Switch id="maintenance-mode" />
                                <Label htmlFor="maintenance-mode">Enable Maintenance Mode</Label>
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button variant="secondary">Save General Settings</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
                <TabsContent value="appearance">
                    <AppearanceSettings />
                </TabsContent>
                <TabsContent value="api">
                    <Card>
                        <CardHeader>
                            <CardTitle>API & Integrations</CardTitle>
                            <CardDescription>Manage API keys and third-party service integrations.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                             <div className="space-y-1">
                                <Label htmlFor="google-analytics-id">Google Analytics ID</Label>
                                <Input id="google-analytics-id" placeholder="UA-XXXXX-Y" />
                            </div>
                             <div className="space-y-1">
                                <Label htmlFor="genkit-api-key">Genkit API Key</Label>
                                <Input id="genkit-api-key" type="password" defaultValue="xxxxxxxxxxxxxxxxx" />
                            </div>
                        </CardContent>
                        <CardFooter>
                            <Button variant="secondary">Save API Settings</Button>
                        </CardFooter>
                    </Card>
                </TabsContent>
                <TabsContent value="advanced">
                    <Card>
                        <CardHeader>
                            <CardTitle>Advanced Settings</CardTitle>
                            <CardDescription>Handle with care. These settings can affect your entire site.</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between rounded-lg border border-destructive p-4">
                                <div>
                                    <Label className="font-bold">Clear Cache</Label>
                                    <p className="text-sm text-muted-foreground">This will clear all server-side caches.</p>
                                </div>
                                <Button variant="destructive">Clear Cache</Button>
                            </div>
                             <div className="flex items-center justify-between rounded-lg border border-destructive p-4">
                                <div>
                                    <Label className="font-bold">Reset Site Data</Label>
                                    <p className="text-sm text-muted-foreground">This will permanently delete all user and course data. This action cannot be undone.</p>
                                </div>
                                <Button variant="destructive">Reset Data</Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}