// Banking Tab Component

"use client"

import { useState } from "react"
import type { BankingResult } from "../core/domain/entities"
import type { ApiClient } from "../adapters/api.client"

interface BankingTabProps {
  apiClient: ApiClient
}

export function BankingTab({ apiClient }: BankingTabProps) {
  const [shipId, setShipId] = useState("SHIP001")
  const [year, setYear] = useState(2024)
  const [amount, setAmount] = useState("10000")
  const [result, setResult] = useState<BankingResult | null>(null)
  const [action, setAction] = useState<"bank" | "apply">("bank")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleAction() {
    try {
      setLoading(true)
      setError(null)

      if (action === "bank") {
        const res = await apiClient.bankSurplus(shipId, year, Number.parseFloat(amount))
        setResult(res)
      } else {
        const res = await apiClient.applyBanked(shipId, year, Number.parseFloat(amount))
        setResult(res)
      }
    } catch (err) {
      setError(String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
        <h3 className="text-lg font-semibold mb-4">Banking Operations</h3>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium mb-2">Ship ID</label>
            <input
              type="text"
              value={shipId}
              onChange={(e) => setShipId(e.target.value)}
              className="w-full px-3 py-2 border border-slate-700 bg-slate-800 rounded-md text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">Year</label>
            <input
              type="number"
              value={year}
              onChange={(e) => setYear(Number.parseInt(e.target.value))}
              className="w-full px-3 py-2 border border-slate-700 bg-slate-800 rounded-md text-sm"
            />
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Amount (gCO₂e)</label>
          <input
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full px-3 py-2 border border-slate-700 bg-slate-800 rounded-md text-sm"
          />
        </div>

        <div className="flex gap-2 mb-4">
          <button
            onClick={() => setAction("bank")}
            className={`flex-1 py-2 rounded-md font-medium transition ${
              action === "bank" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            Bank Surplus
          </button>
          <button
            onClick={() => setAction("apply")}
            className={`flex-1 py-2 rounded-md font-medium transition ${
              action === "apply" ? "bg-blue-600 text-white" : "bg-slate-800 text-slate-400 hover:bg-slate-700"
            }`}
          >
            Apply Banked
          </button>
        </div>

        <button
          onClick={handleAction}
          disabled={loading}
          className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 rounded-md font-medium transition"
        >
          {loading ? "Processing..." : "Execute"}
        </button>
      </div>

      {error && <div className="p-4 bg-red-900/50 border border-red-700 rounded-md text-red-200">{error}</div>}

      {result && (
        <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Result</h3>
          <div className="space-y-3">
            <div className="flex justify-between py-2 border-b border-slate-700">
              <span>CB Before</span>
              <span className="font-mono font-semibold">{result.cbBefore.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 border-b border-slate-700">
              <span>Applied</span>
              <span className="font-mono font-semibold text-blue-400">{result.applied.toFixed(2)}</span>
            </div>
            <div className="flex justify-between py-2 bg-slate-800/50 px-3 py-2 rounded-md">
              <span className="font-semibold">CB After</span>
              <span className="font-mono font-semibold text-emerald-400">{result.cbAfter.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
