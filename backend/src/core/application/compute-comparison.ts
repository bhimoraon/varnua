// Use case: Compare baseline vs current routes

import { TARGET_INTENSITY_2025 } from "../domain/entities"
import type { RouteRepository } from "../domain/ports"

export interface ComparisonResult {
  routeId: string
  baseline: number
  comparison: number
  percentDiff: number
  compliant: boolean
}

export class ComputeComparisonUseCase {
  constructor(private routeRepository: RouteRepository) {}

  async execute(year: number): Promise<ComparisonResult[]> {
    const routes = await this.routeRepository.findByYear(year)
    const baseline = await this.routeRepository.getBaseline(year)

    if (!baseline) {
      throw new Error("No baseline set for year: " + year)
    }

    return routes
      .filter((r) => r.id !== baseline.id)
      .map((route) => ({
        routeId: route.routeId,
        baseline: baseline.ghgIntensity,
        comparison: route.ghgIntensity,
        percentDiff: (route.ghgIntensity / baseline.ghgIntensity - 1) * 100,
        compliant: route.ghgIntensity <= TARGET_INTENSITY_2025,
      }))
  }
}
