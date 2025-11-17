"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Calculator, Download, AlertCircle, CheckCircle, TrendingUp } from "lucide-react";

export default function CalculatorPage() {
  const router = useRouter();
  const [filesUploaded, setFilesUploaded] = useState(false);
  const [calculating, setCalculating] = useState(false);
  const [calculated, setCalculated] = useState(false);

  const handleCalculate = () => {
    setCalculating(true);
    setTimeout(() => {
      setCalculating(false);
      setCalculated(true);
    }, 2000);
  };

  // Mock data for demonstration
  const mockAttorneys = [
    { name: "Michael Cohen", capReached: true, firmSplit: "$85,240", excess: "$10,240", oaSplit: "$1,024", waTotal: "$512" },
    { name: "Ajay Mago", capReached: true, firmSplit: "$78,450", excess: "$3,450", oaSplit: "$345", waTotal: "$172.50" },
    { name: "Jim Anderson", capReached: false, firmSplit: "$62,800", excess: "$0", oaSplit: "$0", waTotal: "$0" },
    { name: "Gary Thompson", capReached: false, firmSplit: "$71,200", excess: "$0", oaSplit: "$0", waTotal: "$0" },
  ];

  const mockWASplits = [
    { attorney: "Michael Cohen", wa: "Keith Johnson", hours: "12.5", rate: "$350", amount: "$4,375", split5: "$218.75" },
    { attorney: "Michael Cohen", wa: "Joan Martinez", hours: "8.2", rate: "$400", amount: "$3,280", split5: "$164.00" },
    { attorney: "Ajay Mago", wa: "Sarah Lee", hours: "6.0", rate: "$380", amount: "$2,280", split5: "$114.00" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto p-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Post-$75K Cap Distribution Calculator
            </h1>
            <p className="text-lg text-slate-600">
              Automate complex 10% OA / 5% WA split calculations (Priority 1)
            </p>
          </div>
          <Button variant="outline" onClick={() => router.push("/")}>
            Back to Dashboard
          </Button>
        </div>

        {/* Status Banner */}
        <Card className="mb-6 bg-blue-50 border-blue-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-medium text-blue-900">About This Calculator</p>
                <p className="text-sm text-blue-700 mt-1">
                  This automation eliminates the most time-consuming calculation bottleneck by automatically handling the 10% OA / 5% WA splits when attorneys exceed their $75,000 firm contribution cap. The calculator tracks invoices by payment date, calculates working attorney distributions based on hours and rates, and handles custom percentage splits.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Workflow */}
        <div className="grid lg:grid-cols-3 gap-6 mb-6">
          {/* Step 1: Upload */}
          <Card className={filesUploaded ? "border-green-300 bg-green-50" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Upload className="w-6 h-6 text-blue-600" />
                {filesUploaded && <CheckCircle className="w-5 h-5 text-green-600" />}
              </div>
              <CardTitle>1. Upload Files</CardTitle>
              <CardDescription>
                Upload required input files
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${filesUploaded ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Draw Report (Bill4Time)</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${filesUploaded ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>OA Split Spreadsheet</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${filesUploaded ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Cap Tracking Spreadsheet</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${filesUploaded ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Expense List</span>
                </div>
              </div>
              <Button
                className="w-full"
                onClick={() => setFilesUploaded(true)}
                disabled={filesUploaded}
              >
                {filesUploaded ? "Files Uploaded ✓" : "Upload Files"}
              </Button>
            </CardContent>
          </Card>

          {/* Step 2: Calculate */}
          <Card className={calculated ? "border-green-300 bg-green-50" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <Calculator className="w-6 h-6 text-blue-600" />
                {calculated && <CheckCircle className="w-5 h-5 text-green-600" />}
              </div>
              <CardTitle>2. Run Calculation</CardTitle>
              <CardDescription>
                Automated cap calculations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${calculated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Identify attorneys over cap</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${calculated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Calculate 10% OA splits</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${calculated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Calculate 5% WA splits</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${calculated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Apply custom percentages</span>
                </div>
              </div>
              <Button
                className="w-full"
                onClick={handleCalculate}
                disabled={!filesUploaded || calculating || calculated}
              >
                {calculating ? "Calculating..." : calculated ? "Calculation Complete ✓" : "Start Calculation"}
              </Button>
            </CardContent>
          </Card>

          {/* Step 3: Download */}
          <Card>
            <CardHeader>
              <Download className="w-6 h-6 text-blue-600" />
              <CardTitle>3. Download Results</CardTitle>
              <CardDescription>
                Get your updated reports
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${calculated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Updated Draw Report</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${calculated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Cap Calculation Sheet</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${calculated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Updated Attorney Draw</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${calculated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Summary Sheet</span>
                </div>
              </div>
              <Button
                className="w-full"
                disabled={!calculated}
                variant={calculated ? "default" : "secondary"}
              >
                Download All Files
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        {calculated && (
          <Tabs defaultValue="overview" className="space-y-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="overview">Cap Overview</TabsTrigger>
              <TabsTrigger value="wa-splits">WA Splits Detail</TabsTrigger>
              <TabsTrigger value="summary">Summary</TabsTrigger>
            </TabsList>

            <TabsContent value="overview" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Attorney Cap Status</CardTitle>
                  <CardDescription>
                    Overview of all attorneys and their $75K cap status
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Attorney</th>
                          <th className="text-left py-3 px-4">Status</th>
                          <th className="text-right py-3 px-4">Firm Split YTD</th>
                          <th className="text-right py-3 px-4">Excess Over Cap</th>
                          <th className="text-right py-3 px-4">10% OA Split</th>
                          <th className="text-right py-3 px-4">5% WA Total</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockAttorneys.map((attorney, idx) => (
                          <tr key={idx} className="border-b hover:bg-slate-50">
                            <td className="py-3 px-4 font-medium">{attorney.name}</td>
                            <td className="py-3 px-4">
                              {attorney.capReached ? (
                                <span className="text-xs px-2 py-1 bg-orange-100 text-orange-700 rounded-full">
                                  Over Cap
                                </span>
                              ) : (
                                <span className="text-xs px-2 py-1 bg-green-100 text-green-700 rounded-full">
                                  Under Cap
                                </span>
                              )}
                            </td>
                            <td className="text-right py-3 px-4">{attorney.firmSplit}</td>
                            <td className="text-right py-3 px-4 font-medium text-orange-600">
                              {attorney.excess}
                            </td>
                            <td className="text-right py-3 px-4">{attorney.oaSplit}</td>
                            <td className="text-right py-3 px-4">{attorney.waTotal}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="wa-splits" className="space-y-4">
              <Card>
                <CardHeader>
                  <CardTitle>Working Attorney Split Details</CardTitle>
                  <CardDescription>
                    5% splits calculated based on hours and rates for each working attorney
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Originating Attorney</th>
                          <th className="text-left py-3 px-4">Working Attorney</th>
                          <th className="text-right py-3 px-4">Hours</th>
                          <th className="text-right py-3 px-4">Rate</th>
                          <th className="text-right py-3 px-4">Total Amount</th>
                          <th className="text-right py-3 px-4">5% Split</th>
                        </tr>
                      </thead>
                      <tbody>
                        {mockWASplits.map((split, idx) => (
                          <tr key={idx} className="border-b hover:bg-slate-50">
                            <td className="py-3 px-4">{split.attorney}</td>
                            <td className="py-3 px-4 font-medium">{split.wa}</td>
                            <td className="text-right py-3 px-4">{split.hours}</td>
                            <td className="text-right py-3 px-4">{split.rate}</td>
                            <td className="text-right py-3 px-4">{split.amount}</td>
                            <td className="text-right py-3 px-4 font-medium text-green-600">
                              {split.split5}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="summary" className="space-y-4">
              <div className="grid md:grid-cols-3 gap-4">
                <Card>
                  <CardHeader>
                    <TrendingUp className="w-6 h-6 text-green-600 mb-2" />
                    <CardTitle className="text-2xl">$1,881.75</CardTitle>
                    <CardDescription>Total OA Distribution</CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <TrendingUp className="w-6 h-6 text-blue-600 mb-2" />
                    <CardTitle className="text-2xl">$940.88</CardTitle>
                    <CardDescription>Total WA Distribution</CardDescription>
                  </CardHeader>
                </Card>
                <Card>
                  <CardHeader>
                    <CheckCircle className="w-6 h-6 text-purple-600 mb-2" />
                    <CardTitle className="text-2xl">2</CardTitle>
                    <CardDescription>Attorneys Over Cap</CardDescription>
                  </CardHeader>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Validation Summary</CardTitle>
                  <CardDescription>All calculations have been verified</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>All cap thresholds correctly identified</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>Custom split percentages applied successfully</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>Working attorney hours and rates verified</span>
                    </div>
                    <div className="flex items-center gap-3 text-sm">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                      <span>Expense deductions accounted for in net amounts</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        )}
      </div>
    </div>
  );
}
