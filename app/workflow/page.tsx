"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, ChevronRight, Upload, Calculator, FileSpreadsheet, Settings, Download } from "lucide-react";

type Step = {
  id: number;
  title: string;
  description: string;
  icon: any;
  href?: string;
  status: "completed" | "current" | "upcoming";
};

export default function WorkflowPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(1);

  const steps: Step[] = [
    {
      id: 1,
      title: "Upload Draw Report",
      description: "Upload the draw report from Bill4Time and other required spreadsheets",
      icon: Upload,
      status: currentStep > 1 ? "completed" : currentStep === 1 ? "current" : "upcoming",
    },
    {
      id: 2,
      title: "Expense Report Comparison",
      description: "Automatically identify discrepancies between expense reports and draw reports",
      icon: FileSpreadsheet,
      href: "/expense-list",
      status: currentStep > 2 ? "completed" : currentStep === 2 ? "current" : "upcoming",
    },
    {
      id: 3,
      title: "OA Split Automation",
      description: "Apply custom originating attorney splits and referral fees",
      icon: Settings,
      href: "/custom-splits",
      status: currentStep > 3 ? "completed" : currentStep === 3 ? "current" : "upcoming",
    },
    {
      id: 4,
      title: "Post-$75K Cap Distribution",
      description: "Calculate the 10% OA / 5% WA splits for attorneys over the $75K cap",
      icon: Calculator,
      href: "/calculator",
      status: currentStep > 4 ? "completed" : currentStep === 4 ? "current" : "upcoming",
    },
    {
      id: 5,
      title: "Review & Download",
      description: "Review all calculations and download the updated draw reports",
      icon: Download,
      status: currentStep > 5 ? "completed" : currentStep === 5 ? "current" : "upcoming",
    },
  ];

  const handleStepClick = (step: Step) => {
    if (step.href) {
      router.push(step.href);
    } else if (step.id <= currentStep + 1) {
      setCurrentStep(step.id);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto p-8">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Draw Process Workflow
            </h1>
            <p className="text-lg text-slate-600">
              Follow these steps to complete your bi-weekly draw automation
            </p>
          </div>
          <Button variant="outline" onClick={() => router.push("/")}>
            Back to Dashboard
          </Button>
        </div>

        {/* Progress Bar */}
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Process Overview</CardTitle>
            <CardDescription>
              Step {currentStep} of {steps.length} - {Math.round((currentStep / steps.length) * 100)}% Complete
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="w-full bg-slate-200 rounded-full h-3">
              <div
                className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(currentStep / steps.length) * 100}%` }}
              />
            </div>
          </CardContent>
        </Card>

        {/* Steps */}
        <div className="space-y-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isActive = step.status === "current";
            const isCompleted = step.status === "completed";
            const isUpcoming = step.status === "upcoming";

            return (
              <Card
                key={step.id}
                className={`transition-all cursor-pointer ${
                  isActive ? "ring-2 ring-blue-500 shadow-lg" : ""
                } ${isCompleted ? "bg-green-50 border-green-200" : ""} ${
                  isUpcoming ? "opacity-60" : ""
                }`}
                onClick={() => handleStepClick(step)}
              >
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${
                        isCompleted
                          ? "bg-green-500"
                          : isActive
                          ? "bg-blue-500"
                          : "bg-slate-300"
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="w-6 h-6 text-white" />
                      ) : (
                        <Icon className="w-6 h-6 text-white" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-xl">{step.title}</CardTitle>
                        {isActive && (
                          <span className="text-sm font-medium px-3 py-1 bg-blue-100 text-blue-700 rounded-full">
                            Current Step
                          </span>
                        )}
                        {isCompleted && (
                          <span className="text-sm font-medium px-3 py-1 bg-green-100 text-green-700 rounded-full">
                            Completed
                          </span>
                        )}
                      </div>
                      <CardDescription className="mt-1">
                        {step.description}
                      </CardDescription>
                    </div>
                    <ChevronRight
                      className={`w-6 h-6 ${
                        isUpcoming ? "text-slate-400" : "text-slate-600"
                      }`}
                    />
                  </div>
                </CardHeader>
                {isActive && (
                  <CardContent>
                    <div className="flex gap-3">
                      <Button
                        onClick={(e) => {
                          e.stopPropagation();
                          if (step.href) {
                            router.push(step.href);
                          } else {
                            setCurrentStep(step.id + 1);
                          }
                        }}
                      >
                        {step.href ? "Open Module" : "Complete Step"}
                      </Button>
                      {index > 0 && (
                        <Button
                          variant="outline"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCurrentStep(step.id - 1);
                          }}
                        >
                          Previous Step
                        </Button>
                      )}
                    </div>
                  </CardContent>
                )}
              </Card>
            );
          })}
        </div>

        {/* Action Buttons */}
        {currentStep === steps.length && (
          <Card className="mt-8 bg-gradient-to-r from-green-500 to-green-600 text-white border-0">
            <CardHeader>
              <CardTitle className="text-white">Process Complete!</CardTitle>
              <CardDescription className="text-green-100">
                All steps have been completed. You can now review and download your updated draw reports.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex gap-4">
                <Button
                  variant="secondary"
                  className="bg-white text-green-600 hover:bg-green-50"
                >
                  Download All Reports
                </Button>
                <Button
                  variant="outline"
                  className="text-white border-white hover:bg-green-700"
                  onClick={() => setCurrentStep(1)}
                >
                  Start New Process
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
