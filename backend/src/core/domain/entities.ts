// Domain entities for Fuel EU Maritime compliance

export interface Route {
  id: string
  routeId: string
  vesselType: string
  fuelType: string
  year: number
  ghgIntensity: number // gCO₂e/MJ
  fuelConsumption: number // tonnes
  distance: number // km
  totalEmissions: number // tonnes
  isBaseline: boolean
  createdAt: Date
}

export interface ComplianceBalance {
  shipId: string
  year: number
  cbGco2eq: number // gCO₂e in MJ equivalent
  calculatedAt: Date
}

export interface BankEntry {
  id: string
  shipId: string
  year: number
  amountGco2eq: number
  bankedAt: Date
}

export interface Pool {
  id: string
  year: number
  createdAt: Date
}

export interface PoolMember {
  id: string
  poolId: string
  shipId: string
  cbBefore: number
  cbAfter: number
}

export const TARGET_INTENSITY_2025 = 89.3368 // gCO₂e/MJ
export const ENERGY_FACTOR = 41000 // MJ per tonne of fuel
