// Main Dashboard Page

"use client"

import { useState } from "react"
import { RoutesTab } from "@/components/routes-tab"
import { CompareTab } from "@/components/compare-tab"
import { BankingTab } from "@/components/banking-tab"
import { PoolingTab } from "@/components/pooling-tab"
import { ApiClient } from "@/adapters/api.client"

const apiClient = new ApiClient()

type TabType = "routes" | "compare" | "banking" | "pooling"

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState<TabType>("routes")

  const tabs: Array<{ id: TabType; label: string; icon: string }> = [
    { id: "routes", label: "Routes", icon: "🛢️" },
    { id: "compare", label: "Compare", icon: "📊" },
    { id: "banking", label: "Banking", icon: "🏦" },
    { id: "pooling", label: "Pooling", icon: "🤝" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <header className="border-b border-slate-700 bg-slate-900/50 backdrop-blur sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            FuelEU Maritime Compliance
          </h1>
          <p className="text-slate-400 text-sm mt-1">Fuel EU Directive Compliance Dashboard</p>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="mb-8">
          <div className="flex gap-2 border-b border-slate-700 overflow-x-auto">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? "border-blue-500 text-blue-400"
                    : "border-transparent text-slate-400 hover:text-slate-300"
                }`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-slate-900/30 border border-slate-700/50 rounded-lg p-6 backdrop-blur">
          {activeTab === "routes" && <RoutesTab apiClient={apiClient} />}
          {activeTab === "compare" && <CompareTab apiClient={apiClient} />}
          {activeTab === "banking" && <BankingTab apiClient={apiClient} />}
          {activeTab === "pooling" && <PoolingTab apiClient={apiClient} />}
        </div>
      </main>
    </div>
  )
}
