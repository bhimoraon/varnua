// API client adapter

import type { ApiPort } from "../core/ports/api.port"
import type { Route, ComparisonResult, ComplianceBalance, BankingResult, PoolingResult } from "../core/domain/entities"

export class ApiClient implements ApiPort {
  private baseUrl: string

  constructor(baseUrl = "http://localhost:3001") {
    this.baseUrl = baseUrl
  }

  async getRoutes(): Promise<Route[]> {
    const res = await fetch(`${this.baseUrl}/routes`)
    if (!res.ok) throw new Error("Failed to fetch routes")
    return res.json()
  }

  async setBaseline(routeId: string): Promise<void> {
    const res = await fetch(`${this.baseUrl}/routes/${routeId}/baseline`, {
      method: "POST",
    })
    if (!res.ok) throw new Error("Failed to set baseline")
  }

  async getComparison(year: number): Promise<ComparisonResult[]> {
    const res = await fetch(`${this.baseUrl}/routes/comparison?year=${year}`)
    if (!res.ok) throw new Error("Failed to fetch comparison")
    return res.json()
  }

  async getComplianceBalance(shipId: string, year: number): Promise<ComplianceBalance> {
    const res = await fetch(`${this.baseUrl}/compliance/cb?shipId=${shipId}&year=${year}`)
    if (!res.ok) throw new Error("Failed to fetch compliance balance")
    return res.json()
  }

  async bankSurplus(shipId: string, year: number, amount: number): Promise<BankingResult> {
    const res = await fetch(`${this.baseUrl}/banking/bank`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shipId, year, amount }),
    })
    if (!res.ok) throw new Error("Failed to bank surplus")
    return res.json()
  }

  async applyBanked(shipId: string, year: number, amount: number): Promise<BankingResult> {
    const res = await fetch(`${this.baseUrl}/banking/apply`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ shipId, year, amount }),
    })
    if (!res.ok) throw new Error("Failed to apply banked amount")
    return res.json()
  }

  async createPool(year: number, members: Array<{ shipId: string; cbBefore: number }>): Promise<PoolingResult> {
    const res = await fetch(`${this.baseUrl}/pools`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ year, members }),
    })
    if (!res.ok) throw new Error("Failed to create pool")
    return res.json()
  }
}
