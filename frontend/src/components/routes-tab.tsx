// Routes Tab Component

"use client"

import { useState, useEffect } from "react"
import type { Route } from "../core/domain/entities"
import type { ApiClient } from "../adapters/api.client"

interface RoutesTabProps {
  apiClient: ApiClient
}

export function RoutesTab({ apiClient }: RoutesTabProps) {
  const [routes, setRoutes] = useState<Route[]>([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    vesselType: "",
    fuelType: "",
    year: 2024,
  })

  useEffect(() => {
    loadRoutes()
  }, [])

  async function loadRoutes() {
    try {
      setLoading(true)
      const data = await apiClient.getRoutes()
      setRoutes(data)
    } catch (error) {
      console.error("Failed to load routes:", error)
    } finally {
      setLoading(false)
    }
  }

  async function handleSetBaseline(routeId: string) {
    try {
      await apiClient.setBaseline(routeId)
      await loadRoutes()
    } catch (error) {
      console.error("Failed to set baseline:", error)
    }
  }

  const filteredRoutes = routes.filter((r) => {
    if (filters.vesselType && r.vesselType !== filters.vesselType) return false
    if (filters.fuelType && r.fuelType !== filters.fuelType) return false
    if (filters.year && r.year !== filters.year) return false
    return true
  })

  const vesselTypes = [...new Set(routes.map((r) => r.vesselType))]
  const fuelTypes = [...new Set(routes.map((r) => r.fuelType))]
  const years = [...new Set(routes.map((r) => r.year))]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium mb-2">Vessel Type</label>
          <select
            value={filters.vesselType}
            onChange={(e) => setFilters({ ...filters, vesselType: e.target.value })}
            className="w-full px-3 py-2 border border-slate-700 bg-slate-900 rounded-md text-sm"
          >
            <option value="">All Types</option>
            {vesselTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Fuel Type</label>
          <select
            value={filters.fuelType}
            onChange={(e) => setFilters({ ...filters, fuelType: e.target.value })}
            className="w-full px-3 py-2 border border-slate-700 bg-slate-900 rounded-md text-sm"
          >
            <option value="">All Types</option>
            {fuelTypes.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Year</label>
          <select
            value={filters.year}
            onChange={(e) => setFilters({ ...filters, year: Number.parseInt(e.target.value) })}
            className="w-full px-3 py-2 border border-slate-700 bg-slate-900 rounded-md text-sm"
          >
            {years.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="border-b border-slate-700">
            <tr>
              <th className="text-left py-3 px-4 font-semibold">Route ID</th>
              <th className="text-left py-3 px-4 font-semibold">Vessel Type</th>
              <th className="text-left py-3 px-4 font-semibold">Fuel Type</th>
              <th className="text-right py-3 px-4 font-semibold">GHG Intensity</th>
              <th className="text-right py-3 px-4 font-semibold">Fuel (t)</th>
              <th className="text-right py-3 px-4 font-semibold">Distance (km)</th>
              <th className="text-right py-3 px-4 font-semibold">Emissions (t)</th>
              <th className="text-center py-3 px-4 font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredRoutes.map((route) => (
              <tr key={route.id} className="border-b border-slate-800 hover:bg-slate-800/50">
                <td className="py-3 px-4">{route.routeId}</td>
                <td className="py-3 px-4">{route.vesselType}</td>
                <td className="py-3 px-4">{route.fuelType}</td>
                <td className="py-3 px-4 text-right font-mono">{route.ghgIntensity.toFixed(2)}</td>
                <td className="py-3 px-4 text-right font-mono">{route.fuelConsumption.toFixed(0)}</td>
                <td className="py-3 px-4 text-right font-mono">{route.distance}</td>
                <td className="py-3 px-4 text-right font-mono">{route.totalEmissions.toFixed(0)}</td>
                <td className="py-3 px-4 text-center">
                  {route.isBaseline ? (
                    <span className="text-xs font-semibold text-emerald-400">BASELINE</span>
                  ) : (
                    <button
                      onClick={() => handleSetBaseline(route.id)}
                      className="px-2 py-1 text-xs bg-blue-600 hover:bg-blue-700 rounded-md transition"
                    >
                      Set Baseline
                    </button>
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
