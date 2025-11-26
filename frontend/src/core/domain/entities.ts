// Frontend domain entities (mirrored from backend)

export interface Route {
  id: string
  routeId: string
  vesselType: string
  fuelType: string
  year: number
  ghgIntensity: number
  fuelConsumption: number
  distance: number
  totalEmissions: number
  isBaseline: boolean
  createdAt: string
}

export interface ComparisonResult {
  routeId: string
  baseline: number
  comparison: number
  percentDiff: number
  compliant: boolean
}

export interface ComplianceBalance {
  shipId: string
  year: number
  cbGco2eq: number
}

export interface BankingResult {
  cbBefore: number
  applied: number
  cbAfter: number
}

export interface PoolMember {
  shipId: string
  cbBefore: number
  cbAfter: number
}

export interface PoolingResult {
  poolId: string
  poolSum: number
  members: PoolMember[]
}

export const TARGET_INTENSITY = 89.3368
