"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calculator, FileSpreadsheet, Settings } from "lucide-react";

export default function Home() {
  const router = useRouter();

  const features = [
    {
      title: "Post-$75K Cap Distribution Calculator",
      description: "Automate complex 10% OA / 5% WA split calculations when attorneys exceed their $75,000 firm contribution cap",
      icon: Calculator,
      href: "/calculator",
      status: "Priority 1"
    },
    {
      title: "AI-Generated Expense List",
      description: "Automatically extract and categorize expenses from Bill4Time, distinguishing between attorney reimbursements and vendor payments",
      icon: FileSpreadsheet,
      href: "/expense-list",
      status: "Priority 2"
    },
    {
      title: "Custom Split Management",
      description: "Configure and manage custom attorney split arrangements including Namwolf clients and one-off distributions",
      icon: Settings,
      href: "/custom-splits",
      status: "Configuration"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto p-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-slate-900 mb-2">
            EM3 Distribution Automation
          </h1>
          <p className="text-lg text-slate-600">
            Attorney Distribution Automation Platform - Phase 1 Prototype
          </p>
        </div>

        {/* Welcome Card */}
        <Card className="mb-8 bg-gradient-to-r from-blue-500 to-blue-600 text-white border-0">
          <CardHeader>
            <CardTitle className="text-white">Welcome to Your Distribution Dashboard</CardTitle>
            <CardDescription className="text-blue-100">
              This prototype demonstrates the core automation features designed to streamline your bi-weekly draw process
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-4">
              <Button
                variant="secondary"
                onClick={() => router.push("/workflow")}
                className="bg-white text-blue-600 hover:bg-blue-50"
              >
                Start New Draw Process
              </Button>
              <Button
                variant="outline"
                className="text-white border-white bg-transparent hover:bg-blue-700"
              >
                View Documentation
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Feature Cards */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="hover:shadow-lg transition-shadow cursor-pointer group"
                onClick={() => router.push(feature.href)}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <div className="p-2 bg-blue-100 rounded-lg group-hover:bg-blue-200 transition-colors">
                      <Icon className="w-6 h-6 text-blue-600" />
                    </div>
                    <span className="text-xs font-medium px-2 py-1 bg-slate-100 text-slate-700 rounded-full">
                      {feature.status}
                    </span>
                  </div>
                  <CardTitle className="text-xl">{feature.title}</CardTitle>
                  <CardDescription className="mt-2">
                    {feature.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Button
                    variant="ghost"
                    className="w-full group-hover:bg-blue-50"
                  >
                    Open Module →
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Estimated Time Savings</CardDescription>
              <CardTitle className="text-3xl text-green-600">5+ hours</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Per bi-weekly draw cycle</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Target Timeline</CardDescription>
              <CardTitle className="text-3xl text-blue-600">5-6 weeks</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Phase 1 implementation</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <CardDescription>Current Process Time</CardDescription>
              <CardTitle className="text-3xl text-orange-600">14-18 hrs</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-slate-600">Manual calculation time</p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
