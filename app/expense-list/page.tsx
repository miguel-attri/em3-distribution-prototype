"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, FileSpreadsheet, Download, AlertCircle, CheckCircle, DollarSign, User } from "lucide-react";

export default function ExpenseListPage() {
  const router = useRouter();
  const [filesUploaded, setFilesUploaded] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 2000);
  };

  // Mock data for demonstration
  const mockExpenses = [
    { invoice: "INV-2024-1234", client: "ABC Corp", amount: "$500.00", attorney: "Michael Cohen", description: "Court filing fees", reimbursable: "Yes", type: "Attorney" },
    { invoice: "INV-2024-1235", client: "XYZ LLC", amount: "$1,250.00", attorney: "Joan Martinez", description: "Expert witness services", reimbursable: "No", type: "Vendor" },
    { invoice: "INV-2024-1236", client: "Smith Family Trust", amount: "$85.00", attorney: "Jim Anderson", description: "Document copies", reimbursable: "Yes", type: "Attorney" },
    { invoice: "INV-2024-1237", client: "Johnson Enterprises", amount: "$3,500.00", attorney: "Gary Thompson", description: "Deposition transcript", reimbursable: "No", type: "Vendor" },
    { invoice: "INV-2024-1238", client: "Tech Startup Inc", amount: "$225.00", attorney: "Ajay Mago", description: "Travel expenses", reimbursable: "Yes", type: "Attorney" },
    { invoice: "INV-2024-1239", client: "Real Estate Partners", amount: "$680.00", attorney: "Michael Cohen", description: "Title search", reimbursable: "No", type: "Vendor" },
  ];

  const attorneyReimbursements = mockExpenses.filter(e => e.type === "Attorney");
  const vendorPayments = mockExpenses.filter(e => e.type === "Vendor");

  const totalAttorneyReimb = attorneyReimbursements.reduce((sum, e) =>
    sum + parseFloat(e.amount.replace(/[$,]/g, '')), 0
  );
  const totalVendorPayments = vendorPayments.reduce((sum, e) =>
    sum + parseFloat(e.amount.replace(/[$,]/g, '')), 0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto p-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              AI-Generated Expense List
            </h1>
            <p className="text-lg text-slate-600">
              Automatically extract and categorize expenses from Bill4Time (Priority 2)
            </p>
          </div>
          <Button variant="outline" onClick={() => router.push("/")}>
            Back to Dashboard
          </Button>
        </div>

        {/* Status Banner */}
        <Card className="mb-6 bg-purple-50 border-purple-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-purple-600 mt-0.5" />
              <div>
                <p className="font-medium text-purple-900">About This Feature</p>
                <p className="text-sm text-purple-700 mt-1">
                  This automation replaces hours of manual detective work by automatically extracting expense information from Bill4Time into a ready-to-use list. It distinguishes between attorney reimbursements and vendor payments, and maps all expenses to determine which qualify for automatic reimbursement and which require manual human review.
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
                <Upload className="w-6 h-6 text-purple-600" />
                {filesUploaded && <CheckCircle className="w-5 h-5 text-green-600" />}
              </div>
              <CardTitle>1. Upload Data</CardTitle>
              <CardDescription>
                Upload draw report and date range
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
                  <span>Date Range Selection</span>
                </div>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex gap-2">
                  <input
                    type="date"
                    className="flex-1 px-3 py-2 border rounded-md text-sm"
                    defaultValue="2024-01-01"
                  />
                  <input
                    type="date"
                    className="flex-1 px-3 py-2 border rounded-md text-sm"
                    defaultValue="2024-01-15"
                  />
                </div>
              </div>
              <Button
                className="w-full"
                onClick={() => setFilesUploaded(true)}
                disabled={filesUploaded}
              >
                {filesUploaded ? "Files Uploaded ✓" : "Upload & Set Range"}
              </Button>
            </CardContent>
          </Card>

          {/* Step 2: Generate */}
          <Card className={generated ? "border-green-300 bg-green-50" : ""}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <FileSpreadsheet className="w-6 h-6 text-purple-600" />
                {generated && <CheckCircle className="w-5 h-5 text-green-600" />}
              </div>
              <CardTitle>2. AI Processing</CardTitle>
              <CardDescription>
                Extract and categorize expenses
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${generated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Extract expense data</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${generated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Categorize by type</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${generated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Identify reimbursable status</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${generated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Generate summary report</span>
                </div>
              </div>
              <Button
                className="w-full"
                onClick={handleGenerate}
                disabled={!filesUploaded || generating || generated}
              >
                {generating ? "Processing..." : generated ? "Generation Complete ✓" : "Generate Expense List"}
              </Button>
            </CardContent>
          </Card>

          {/* Step 3: Download */}
          <Card>
            <CardHeader>
              <Download className="w-6 h-6 text-purple-600" />
              <CardTitle>3. Download Results</CardTitle>
              <CardDescription>
                Get formatted expense list
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 text-sm text-slate-600 mb-4">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${generated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Expense List Spreadsheet</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${generated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Summary Tab</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${generated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Attorney Reimbursements</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${generated ? "bg-green-500" : "bg-slate-300"}`} />
                  <span>Vendor Payments</span>
                </div>
              </div>
              <Button
                className="w-full"
                disabled={!generated}
                variant={generated ? "default" : "secondary"}
              >
                Download Excel File
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Results Section */}
        {generated && (
          <>
            {/* Summary Cards */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <Card>
                <CardHeader>
                  <DollarSign className="w-6 h-6 text-green-600 mb-2" />
                  <CardTitle className="text-2xl">${totalAttorneyReimb.toFixed(2)}</CardTitle>
                  <CardDescription>Attorney Reimbursements</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{attorneyReimbursements.length} items</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <User className="w-6 h-6 text-blue-600 mb-2" />
                  <CardTitle className="text-2xl">${totalVendorPayments.toFixed(2)}</CardTitle>
                  <CardDescription>Vendor Payments</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">{vendorPayments.length} items</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CheckCircle className="w-6 h-6 text-purple-600 mb-2" />
                  <CardTitle className="text-2xl">{mockExpenses.length}</CardTitle>
                  <CardDescription>Total Expenses Processed</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-slate-600">100% categorized</p>
                </CardContent>
              </Card>
            </div>

            <Tabs defaultValue="all" className="space-y-4">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="all">All Expenses</TabsTrigger>
                <TabsTrigger value="attorney">Attorney Reimbursements</TabsTrigger>
                <TabsTrigger value="vendor">Vendor Payments</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Complete Expense List</CardTitle>
                    <CardDescription>
                      All expenses extracted from the draw report for the selected date range
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4">Invoice #</th>
                            <th className="text-left py-3 px-4">Client</th>
                            <th className="text-right py-3 px-4">Amount</th>
                            <th className="text-left py-3 px-4">Attorney</th>
                            <th className="text-left py-3 px-4">Description</th>
                            <th className="text-left py-3 px-4">Type</th>
                            <th className="text-left py-3 px-4">Reimbursable</th>
                          </tr>
                        </thead>
                        <tbody>
                          {mockExpenses.map((expense, idx) => (
                            <tr key={idx} className="border-b hover:bg-slate-50">
                              <td className="py-3 px-4 font-mono text-sm">{expense.invoice}</td>
                              <td className="py-3 px-4">{expense.client}</td>
                              <td className="text-right py-3 px-4 font-medium">{expense.amount}</td>
                              <td className="py-3 px-4">{expense.attorney}</td>
                              <td className="py-3 px-4 text-sm text-slate-600">{expense.description}</td>
                              <td className="py-3 px-4">
                                <span className={`text-xs px-2 py-1 rounded-full ${
                                  expense.type === "Attorney"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-blue-100 text-blue-700"
                                }`}>
                                  {expense.type}
                                </span>
                              </td>
                              <td className="py-3 px-4">
                                {expense.reimbursable === "Yes" ? (
                                  <CheckCircle className="w-4 h-4 text-green-600" />
                                ) : (
                                  <span className="text-slate-400">—</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="attorney" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Attorney Reimbursements</CardTitle>
                    <CardDescription>
                      Expenses that need to be reimbursed directly to attorneys
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4">Invoice #</th>
                            <th className="text-left py-3 px-4">Client</th>
                            <th className="text-right py-3 px-4">Amount</th>
                            <th className="text-left py-3 px-4">Attorney</th>
                            <th className="text-left py-3 px-4">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          {attorneyReimbursements.map((expense, idx) => (
                            <tr key={idx} className="border-b hover:bg-slate-50">
                              <td className="py-3 px-4 font-mono text-sm">{expense.invoice}</td>
                              <td className="py-3 px-4">{expense.client}</td>
                              <td className="text-right py-3 px-4 font-medium text-green-600">{expense.amount}</td>
                              <td className="py-3 px-4 font-medium">{expense.attorney}</td>
                              <td className="py-3 px-4 text-sm text-slate-600">{expense.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="vendor" className="space-y-4">
                <Card>
                  <CardHeader>
                    <CardTitle>Vendor Payments</CardTitle>
                    <CardDescription>
                      Expenses that require direct vendor payment processing
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b">
                            <th className="text-left py-3 px-4">Invoice #</th>
                            <th className="text-left py-3 px-4">Client</th>
                            <th className="text-right py-3 px-4">Amount</th>
                            <th className="text-left py-3 px-4">Attorney</th>
                            <th className="text-left py-3 px-4">Description</th>
                          </tr>
                        </thead>
                        <tbody>
                          {vendorPayments.map((expense, idx) => (
                            <tr key={idx} className="border-b hover:bg-slate-50">
                              <td className="py-3 px-4 font-mono text-sm">{expense.invoice}</td>
                              <td className="py-3 px-4">{expense.client}</td>
                              <td className="text-right py-3 px-4 font-medium text-blue-600">{expense.amount}</td>
                              <td className="py-3 px-4 font-medium">{expense.attorney}</td>
                              <td className="py-3 px-4 text-sm text-slate-600">{expense.description}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </>
        )}
      </div>
    </div>
  );
}
