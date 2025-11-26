// Ports (interfaces) for dependency inversion

import type { Route, ComplianceBalance, BankEntry, Pool, PoolMember } from "./entities"

export interface RouteRepository {
  findAll(): Promise<Route[]>
  findById(id: string): Promise<Route | null>
  findByYear(year: number): Promise<Route[]>
  setBaseline(id: string): Promise<void>
  getBaseline(year: number): Promise<Route | null>
}

export interface ComplianceBalanceRepository {
  save(cb: ComplianceBalance): Promise<void>
  findByShipAndYear(shipId: string, year: number): Promise<ComplianceBalance | null>
}

export interface BankRepository {
  save(entry: BankEntry): Promise<void>
  findByShip(shipId: string, year: number): Promise<BankEntry[]>
  getTotalBanked(shipId: string, year: number): Promise<number>
}

export interface PoolRepository {
  save(pool: Pool): Promise<void>
  saveMembers(members: PoolMember[]): Promise<void>
  findById(id: string): Promise<Pool | null>
  getMembers(poolId: string): Promise<PoolMember[]>
}
