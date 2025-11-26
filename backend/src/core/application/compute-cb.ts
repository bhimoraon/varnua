// Use case: Compute Compliance Balance

import { ENERGY_FACTOR, TARGET_INTENSITY_2025 } from "../domain/entities"
import type { Route } from "../domain/entities"

export class ComputeCBUseCase {
  computeForRoute(route: Route): number {
    const energyInMJ = route.fuelConsumption * ENERGY_FACTOR
    const cb = (TARGET_INTENSITY_2025 - route.ghgIntensity) * energyInMJ
    return Math.round(cb * 100) / 100
  }

  computeAdjustedCB(baseCB: number, totalBanked: number): number {
    return baseCB + totalBanked
  }
}
