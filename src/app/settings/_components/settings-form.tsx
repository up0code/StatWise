"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function SettingsForm() {
  return (
    <Tabs defaultValue="profile">
        <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="security">Security</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
        </TabsList>
        <TabsContent value="profile">
            <Card>
                <CardHeader>
                    <CardTitle>Personal Information</CardTitle>
                    <CardDescription>Update your personal details here.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Label htmlFor="name">Full Name</Label>
                        <Input id="name" defaultValue="John Smith" />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="email">Email Address</Label>
                        <Input id="email" type="email" defaultValue="john@example.com" />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="bio">Bio</Label>
                        <Textarea id="bio" defaultValue="Applied statistics researcher with 5+ years of experience in healthcare data analysis." />
                    </div>
                </CardContent>
                <CardFooter>
                    <Button variant="secondary">Save Changes</Button>
                </CardFooter>
            </Card>
        </TabsContent>
        <TabsContent value="security">
             <Card>
                <CardHeader>
                    <CardTitle>Security</CardTitle>
                    <CardDescription>Manage your password and two-factor authentication.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-1">
                        <Label htmlFor="current-password">Current Password</Label>
                        <Input id="current-password" type="password" />
                    </div>
                    <div className="space-y-1">
                        <Label htmlFor="new-password">New Password</Label>
                        <Input id="new-password" type="password" />
                    </div>
                     <div className="flex items-center space-x-2">
                        <Switch id="2fa-switch" />
                        <Label htmlFor="2fa-switch">Enable Two-Factor Authentication</Label>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button variant="secondary">Update Password</Button>
                </CardFooter>
            </Card>
        </TabsContent>
        <TabsContent value="notifications">
            <Card>
                <CardHeader>
                    <CardTitle>Notifications</CardTitle>
                    <CardDescription>Manage how you receive notifications.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label className="text-base font-semibold">Email Notifications</Label>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="newsletter-check" defaultChecked />
                            <Label htmlFor="newsletter-check" className="font-normal">Monthly Newsletter</Label>
                        </div>
                        <div className="flex items-center space-x-2">
                            <Checkbox id="course-updates-check" defaultChecked/>
                            <Label htmlFor="course-updates-check" className="font-normal">Course Updates</Label>
                        </div>
                         <div className="flex items-center space-x-2">
                            <Checkbox id="security-alerts-check" />
                            <Label htmlFor="security-alerts-check" className="font-normal">Security Alerts</Label>
                        </div>
                    </div>
                </CardContent>
                <CardFooter>
                    <Button variant="secondary">Save Preferences</Button>
                </CardFooter>
            </Card>
        </TabsContent>
    </Tabs>
  );
}
