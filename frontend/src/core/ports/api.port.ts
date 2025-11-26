// API port interface

import type { Route, ComparisonResult, ComplianceBalance, BankingResult, PoolingResult } from "../domain/entities"

export interface ApiPort {
  getRoutes(): Promise<Route[]>
  setBaseline(routeId: string): Promise<void>
  getComparison(year: number): Promise<ComparisonResult[]>
  getComplianceBalance(shipId: string, year: number): Promise<ComplianceBalance>
  bankSurplus(shipId: string, year: number, amount: number): Promise<BankingResult>
  applyBanked(shipId: string, year: number, amount: number): Promise<BankingResult>
  createPool(year: number, members: Array<{ shipId: string; cbBefore: number }>): Promise<PoolingResult>
}
