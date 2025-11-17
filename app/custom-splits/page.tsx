"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Settings, Plus, Edit2, Trash2, AlertCircle, CheckCircle } from "lucide-react";

export default function CustomSplitsPage() {
  const router = useRouter();
  const [showAddForm, setShowAddForm] = useState(false);
  const [selectedScope, setSelectedScope] = useState<string>("invoice");

  // Mock data for demonstration
  const namwolfClients = [
    { client: "Namwolf Case A", oa: "Michael Cohen", firm: "20%", oaSplit: "20%", waSplit: "60%" },
    { client: "Namwolf Case B", oa: "Joan Martinez", firm: "20%", oaSplit: "20%", waSplit: "60%" },
  ];

  const customSplits = [
    {
      id: 1,
      client: "ABC Corporation",
      oa: "Ajay Mago & Jim Anderson",
      firm: "15%",
      oaSplit: "50/50",
      scope: "All Matters",
      referral: "No"
    },
    {
      id: 2,
      client: "XYZ Partnership",
      oa: "Michael Cohen",
      firm: "10%",
      oaSplit: "Custom 70/30",
      scope: "Matter #12345",
      referral: "No"
    },
    {
      id: 3,
      client: "Tech Startup Inc",
      oa: "Gary Thompson",
      firm: "15%",
      oaSplit: "30%",
      scope: "Single Invoice",
      referral: "Yes - 25%"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="container mx-auto p-8 max-w-7xl">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-slate-900 mb-2">
              Custom Split Management
            </h1>
            <p className="text-lg text-slate-600">
              Configure and manage attorney split arrangements
            </p>
          </div>
          <Button variant="outline" onClick={() => router.push("/")}>
            Back to Dashboard
          </Button>
        </div>

        {/* Status Banner */}
        <Card className="mb-6 bg-indigo-50 border-indigo-200">
          <CardContent className="pt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-indigo-600 mt-0.5" />
              <div>
                <p className="font-medium text-indigo-900">About Custom Splits</p>
                <p className="text-sm text-indigo-700 mt-1">
                  This interface allows you to configure custom split arrangements including Namwolf clients (20/20/60), multi-party originating attorney splits, and one-off custom distributions. Define splits at the client level, matter level, or for specific invoices, and preview how they'll be applied before finalizing calculations.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="namwolf" className="space-y-4">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="namwolf">Namwolf Clients</TabsTrigger>
            <TabsTrigger value="custom">Custom Splits</TabsTrigger>
            <TabsTrigger value="add">Add New Split</TabsTrigger>
          </TabsList>

          {/* Namwolf Tab */}
          <TabsContent value="namwolf" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Namwolf Client Configuration</CardTitle>
                    <CardDescription>
                      Special 20/20/60 split arrangement (20% Firm / 20% OA / 60% WA)
                    </CardDescription>
                  </div>
                  <Button onClick={() => setShowAddForm(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Namwolf Client
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {/* Split Visualization */}
                  <div className="p-4 bg-indigo-50 rounded-lg border border-indigo-200">
                    <h4 className="font-medium text-indigo-900 mb-3">Namwolf Split Breakdown</h4>
                    <div className="grid grid-cols-3 gap-4">
                      <div className="text-center">
                        <div className="text-3xl font-bold text-indigo-600">20%</div>
                        <div className="text-sm text-indigo-700 mt-1">Firm Split</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-indigo-600">20%</div>
                        <div className="text-sm text-indigo-700 mt-1">OA Split</div>
                      </div>
                      <div className="text-center">
                        <div className="text-3xl font-bold text-indigo-600">60%</div>
                        <div className="text-sm text-indigo-700 mt-1">WA Split</div>
                      </div>
                    </div>
                  </div>

                  {/* Client List */}
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b">
                          <th className="text-left py-3 px-4">Client Name</th>
                          <th className="text-left py-3 px-4">Originating Attorney</th>
                          <th className="text-center py-3 px-4">Firm Split</th>
                          <th className="text-center py-3 px-4">OA Split</th>
                          <th className="text-center py-3 px-4">WA Split</th>
                          <th className="text-center py-3 px-4">Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {namwolfClients.map((client, idx) => (
                          <tr key={idx} className="border-b hover:bg-slate-50">
                            <td className="py-3 px-4 font-medium">{client.client}</td>
                            <td className="py-3 px-4">{client.oa}</td>
                            <td className="text-center py-3 px-4">
                              <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-sm font-medium">
                                {client.firm}
                              </span>
                            </td>
                            <td className="text-center py-3 px-4">
                              <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-sm font-medium">
                                {client.oaSplit}
                              </span>
                            </td>
                            <td className="text-center py-3 px-4">
                              <span className="px-2 py-1 bg-indigo-100 text-indigo-700 rounded text-sm font-medium">
                                {client.waSplit}
                              </span>
                            </td>
                            <td className="text-center py-3 px-4">
                              <div className="flex items-center justify-center gap-2">
                                <Button variant="ghost" size="sm">
                                  <Edit2 className="w-4 h-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Trash2 className="w-4 h-4" />
                                </Button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Custom Splits Tab */}
          <TabsContent value="custom" className="space-y-4">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Custom Split Arrangements</CardTitle>
                    <CardDescription>
                      All custom attorney split configurations and one-off arrangements
                    </CardDescription>
                  </div>
                  <Button onClick={() => setShowAddForm(true)}>
                    <Plus className="w-4 h-4 mr-2" />
                    Add Custom Split
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4">Client Name</th>
                        <th className="text-left py-3 px-4">Originating Attorney(s)</th>
                        <th className="text-center py-3 px-4">Firm Split</th>
                        <th className="text-center py-3 px-4">OA Split</th>
                        <th className="text-left py-3 px-4">Scope</th>
                        <th className="text-left py-3 px-4">Referral Fee</th>
                        <th className="text-center py-3 px-4">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {customSplits.map((split) => (
                        <tr key={split.id} className="border-b hover:bg-slate-50">
                          <td className="py-3 px-4 font-medium">{split.client}</td>
                          <td className="py-3 px-4">{split.oa}</td>
                          <td className="text-center py-3 px-4">
                            <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-sm font-medium">
                              {split.firm}
                            </span>
                          </td>
                          <td className="text-center py-3 px-4">
                            <span className="px-2 py-1 bg-green-100 text-green-700 rounded text-sm font-medium">
                              {split.oaSplit}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <span className="text-xs px-2 py-1 bg-slate-100 text-slate-700 rounded-full">
                              {split.scope}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-sm">
                            {split.referral === "No" ? (
                              <span className="text-slate-400">—</span>
                            ) : (
                              <span className="text-orange-600 font-medium">{split.referral}</span>
                            )}
                          </td>
                          <td className="text-center py-3 px-4">
                            <div className="flex items-center justify-center gap-2">
                              <Button variant="ghost" size="sm">
                                <Edit2 className="w-4 h-4" />
                              </Button>
                              <Button variant="ghost" size="sm">
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Add New Split Tab */}
          <TabsContent value="add" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Add New Custom Split</CardTitle>
                <CardDescription>
                  Configure a new custom split arrangement with free-form percentage inputs
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6">
                  {/* Split Type Selection */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Split Type</label>
                      <select className="w-full px-3 py-2 border rounded-md">
                        <option>Custom Split</option>
                        <option>Namwolf Client (20/20/60)</option>
                        <option>Referral Fee</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Client Name</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Enter client name"
                      />
                    </div>
                  </div>

                  {/* Attorney Selection */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Primary Originating Attorney</label>
                      <select className="w-full px-3 py-2 border rounded-md">
                        <option>Select attorney...</option>
                        <option>Michael Cohen</option>
                        <option>Ajay Mago</option>
                        <option>Jim Anderson</option>
                        <option>Gary Thompson</option>
                        <option>Joan Martinez</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Secondary OA (Optional)</label>
                      <select className="w-full px-3 py-2 border rounded-md">
                        <option>None</option>
                        <option>Michael Cohen</option>
                        <option>Ajay Mago</option>
                        <option>Jim Anderson</option>
                        <option>Gary Thompson</option>
                        <option>Joan Martinez</option>
                      </select>
                    </div>
                  </div>

                  {/* Percentage Inputs */}
                  <div className="grid md:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Firm Split %</label>
                      <input
                        type="number"
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="15"
                        min="0"
                        max="100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">OA Split %</label>
                      <input
                        type="number"
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="30"
                        min="0"
                        max="100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">WA Split %</label>
                      <input
                        type="number"
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="55"
                        min="0"
                        max="100"
                      />
                    </div>
                  </div>

                  {/* Scope Selection */}
                  <div>
                    <label className="block text-sm font-medium mb-3">Apply This Split To:</label>
                    <div className="grid md:grid-cols-3 gap-3">
                      <div
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedScope === "invoice"
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                        onClick={() => setSelectedScope("invoice")}
                      >
                        <div className="font-medium">Single Invoice</div>
                        <div className="text-sm text-slate-600 mt-1">Apply to one specific invoice only</div>
                      </div>
                      <div
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedScope === "matter"
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                        onClick={() => setSelectedScope("matter")}
                      >
                        <div className="font-medium">Single Matter</div>
                        <div className="text-sm text-slate-600 mt-1">Apply to all invoices for a specific matter</div>
                      </div>
                      <div
                        className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          selectedScope === "client"
                            ? "border-blue-500 bg-blue-50"
                            : "border-slate-200 hover:border-slate-300"
                        }`}
                        onClick={() => setSelectedScope("client")}
                      >
                        <div className="font-medium">All Matters for Client</div>
                        <div className="text-sm text-slate-600 mt-1">Apply to all matters for this client</div>
                      </div>
                    </div>
                  </div>

                  {selectedScope === "matter" && (
                    <div>
                      <label className="block text-sm font-medium mb-2">Matter Number</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Enter matter number"
                      />
                    </div>
                  )}

                  {/* Referral Fee */}
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Referral Fee % (Optional)</label>
                      <input
                        type="number"
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="0"
                        min="0"
                        max="100"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Referral Recipient (Optional)</label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border rounded-md"
                        placeholder="Enter name"
                      />
                    </div>
                  </div>

                  {/* Preview Banner */}
                  <Card className="bg-green-50 border-green-200">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-green-900">Split Preview</p>
                          <p className="text-sm text-green-700 mt-1">
                            This split configuration will be saved and automatically applied during the distribution calculation process
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Action Buttons */}
                  <div className="flex gap-3">
                    <Button type="button" className="flex-1">
                      Save Custom Split
                    </Button>
                    <Button type="button" variant="outline" className="flex-1">
                      Save & Add Another
                    </Button>
                    <Button type="button" variant="ghost">
                      Cancel
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
