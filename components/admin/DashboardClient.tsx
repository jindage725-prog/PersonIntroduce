'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useLanguage } from "@/lib/language-context";

export function DashboardClient({ 
    projectCount, 
    experienceCount, 
    messageCount 
}: { 
    projectCount: number, 
    experienceCount: number, 
    messageCount: number 
}) {
  const { dict } = useLanguage();

  return (
    <div className="flex flex-col gap-8">
        <div className="flex items-center">
            <h1 className="text-lg font-semibold md:text-2xl">{dict.admin.dashboard}</h1>
        </div>
        <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{dict.admin.totalProjects}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{projectCount}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{dict.admin.experienceEntries}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{experienceCount}</div>
                </CardContent>
            </Card>
            <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                    <CardTitle className="text-sm font-medium">{dict.admin.messages}</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">{messageCount}</div>
                </CardContent>
            </Card>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>{dict.admin.recentMessages}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-muted-foreground text-sm">{dict.admin.noMessages}</p>
            </CardContent>
        </Card>
    </div>
  );
}
