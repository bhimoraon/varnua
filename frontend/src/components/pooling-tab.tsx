// Pooling Tab Component

"use client"

import { useState } from "react"
import type { PoolingResult } from "../core/domain/entities"
import type { ApiClient } from "../adapters/api.client"

interface PoolingTabProps {
  apiClient: ApiClient
}

interface PoolMemberInput {
  shipId: string
  cbBefore: number
}

export function PoolingTab({ apiClient }: PoolingTabProps) {
  const [year, setYear] = useState(2024)
  const [members, setMembers] = useState<PoolMemberInput[]>([
    { shipId: "SHIP001", cbBefore: 150000 },
    { shipId: "SHIP002", cbBefore: -50000 },
  ])
  const [result, setResult] = useState<PoolingResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const poolSum = members.reduce((acc, m) => acc + m.cbBefore, 0)
  const isValid = poolSum >= 0

  function updateMember(idx: number, field: keyof PoolMemberInput, value: any) {
    const updated = [...members]
    updated[idx] = { ...updated[idx], [field]: value }
    setMembers(updated)
  }

  function addMember() {
    setMembers([...members, { shipId: `SHIP${members.length + 1}`, cbBefore: 0 }])
  }

  function removeMember(idx: number) {
    setMembers(members.filter((_, i) => i !== idx))
  }

  async function handleCreatePool() {
    try {
      setLoading(true)
      setError(null)
      const res = await apiClient.createPool(year, members)
      setResult(res)
    } catch (err) {
      setError(String(err))
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-lg font-semibold">Pool Members</h3>
            <p className="text-sm text-slate-400">Article 21 - Pooling</p>
          </div>
          <div
            className={`text-right p-3 rounded-md ${isValid ? "bg-emerald-900/50 border border-emerald-700" : "bg-red-900/50 border border-red-700"}`}
          >
            <div className="text-xs text-slate-400">Pool Sum</div>
            <div className={`text-xl font-mono font-bold ${isValid ? "text-emerald-400" : "text-red-400"}`}>
              {poolSum.toFixed(0)}
            </div>
          </div>
        </div>

        <div className="mb-4">
          <label className="block text-sm font-medium mb-2">Year</label>
          <input
            type="number"
            value={year}
            onChange={(e) => setYear(Number.parseInt(e.target.value))}
            className="px-3 py-2 border border-slate-700 bg-slate-800 rounded-md text-sm"
          />
        </div>

        <div className="space-y-2 mb-4">
          {members.map((member, idx) => (
            <div key={idx} className="flex gap-2 items-center bg-slate-800 p-3 rounded-md">
              <input
                type="text"
                value={member.shipId}
                onChange={(e) => updateMember(idx, "shipId", e.target.value)}
                placeholder="Ship ID"
                className="flex-1 px-2 py-1 border border-slate-600 bg-slate-700 rounded text-sm"
              />
              <input
                type="number"
                value={member.cbBefore}
                onChange={(e) => updateMember(idx, "cbBefore", Number.parseFloat(e.target.value))}
                placeholder="CB"
                className="w-32 px-2 py-1 border border-slate-600 bg-slate-700 rounded text-sm font-mono"
              />
              <button
                onClick={() => removeMember(idx)}
                className="px-2 py-1 bg-red-600 hover:bg-red-700 rounded text-sm transition"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <button
          onClick={addMember}
          className="w-full py-2 border-2 border-dashed border-slate-600 hover:border-slate-500 rounded-md text-sm mb-4 transition"
        >
          + Add Member
        </button>

        <button
          onClick={handleCreatePool}
          disabled={!isValid || loading}
          className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 rounded-md font-medium transition"
        >
          {loading ? "Creating Pool..." : "Create Pool"}
        </button>
      </div>

      {error && <div className="p-4 bg-red-900/50 border border-red-700 rounded-md text-red-200">{error}</div>}

      {result && (
        <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
          <h3 className="text-lg font-semibold mb-4">Pool Created: {result.poolId.slice(0, 8)}</h3>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-800 p-3 rounded-md">
              <div className="text-xs text-slate-400">Pool Sum</div>
              <div className="text-lg font-mono font-bold text-emerald-400">{result.poolSum.toFixed(0)}</div>
            </div>
            <div className="bg-slate-800 p-3 rounded-md">
              <div className="text-xs text-slate-400">Members</div>
              <div className="text-lg font-bold">{result.members.length}</div>
            </div>
          </div>

          <div className="space-y-2">
            <h4 className="font-semibold text-sm mb-3">Member Allocations</h4>
            {result.members.map((member, idx) => (
              <div key={idx} className="flex justify-between items-center bg-slate-800 p-3 rounded-md text-sm">
                <span>{member.shipId}</span>
                <div className="flex gap-4 font-mono">
                  <span className="text-slate-400">{member.cbBefore.toFixed(0)}</span>
                  <span>→</span>
                  <span className={member.cbAfter >= 0 ? "text-emerald-400" : "text-red-400"}>
                    {member.cbAfter.toFixed(0)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
