// Compare Tab Component

"use client"

import { useState, useEffect } from "react"
import { type ComparisonResult, TARGET_INTENSITY } from "../core/domain/entities"
import type { ApiClient } from "../adapters/api.client"
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"

interface CompareTabProps {
  apiClient: ApiClient
}

export function CompareTab({ apiClient }: CompareTabProps) {
  const [comparisons, setComparisons] = useState<ComparisonResult[]>([])
  const [loading, setLoading] = useState(true)
  const [year, setYear] = useState(2024)

  useEffect(() => {
    loadComparisons()
  }, [year])

  async function loadComparisons() {
    try {
      setLoading(true)
      const data = await apiClient.getComparison(year)
      setComparisons(data)
    } catch (error) {
      console.error("Failed to load comparisons:", error)
    } finally {
      setLoading(false)
    }
  }

  const chartData = comparisons.map((c) => ({
    routeId: c.routeId,
    baseline: c.baseline,
    comparison: c.comparison,
    target: TARGET_INTENSITY,
  }))

  return (
    <div className="space-y-6">
      <div className="flex gap-4 items-end">
        <div>
          <label className="block text-sm font-medium mb-2">Year</label>
          <select
            value={year}
            onChange={(e) => setYear(Number.parseInt(e.target.value))}
            className="px-3 py-2 border border-slate-700 bg-slate-900 rounded-md text-sm"
          >
            <option value={2024}>2024</option>
            <option value={2025}>2025</option>
          </select>
        </div>
        <div className="text-sm text-slate-400">Target: {TARGET_INTENSITY.toFixed(4)} gCO₂e/MJ</div>
      </div>

      {chartData.length > 0 && (
        <div className="bg-slate-900 p-4 rounded-lg">
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#475569" />
              <XAxis dataKey="routeId" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{ backgroundColor: "#0f172a", border: "1px solid #475569" }}
                formatter={(value: any) => value.toFixed(2)}
              />
              <Legend />
              <Bar dataKey="baseline" fill="#3b82f6" name="Baseline" />
              <Bar dataKey="comparison" fill="#8b5cf6" name="Comparison" />
              <Bar dataKey="target" fill="#10b981" name="Target" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-700">
            <tr>
              <th className="text-left py-3 px-4 font-semibold">Route ID</th>
              <th className="text-right py-3 px-4 font-semibold">Baseline</th>
              <th className="text-right py-3 px-4 font-semibold">Comparison</th>
              <th className="text-right py-3 px-4 font-semibold">% Difference</th>
              <th className="text-center py-3 px-4 font-semibold">Compliant</th>
            </tr>
          </thead>
          <tbody>
            {comparisons.map((comp, idx) => (
              <tr key={idx} className="border-b border-slate-800 hover:bg-slate-800/50">
                <td className="py-3 px-4">{comp.routeId}</td>
                <td className="py-3 px-4 text-right font-mono">{comp.baseline.toFixed(4)}</td>
                <td className="py-3 px-4 text-right font-mono">{comp.comparison.toFixed(4)}</td>
                <td className="py-3 px-4 text-right font-mono">
                  <span className={comp.percentDiff < 0 ? "text-emerald-400" : "text-red-400"}>
                    {comp.percentDiff > 0 ? "+" : ""}
                    {comp.percentDiff.toFixed(2)}%
                  </span>
                </td>
                <td className="py-3 px-4 text-center">
                  {comp.compliant ? (
                    <span className="text-emerald-400 font-semibold">✓</span>
                  ) : (
                    <span className="text-red-400 font-semibold">✗</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
