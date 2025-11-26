// PostgreSQL Route Repository (outbound port implementation)

import { neon } from "@neondatabase/serverless"
import type { Route } from "../../../core/domain/entities"
import type { RouteRepository } from "../../../core/domain/ports"

export class PostgresRouteRepository implements RouteRepository {
  private sql: any

  constructor(databaseUrl: string) {
    this.sql = neon(databaseUrl)
  }

  async findAll(): Promise<Route[]> {
    const result = await this.sql("SELECT * FROM routes ORDER BY created_at DESC")
    return result.map(this.mapToRoute)
  }

  async findById(id: string): Promise<Route | null> {
    const result = await this.sql("SELECT * FROM routes WHERE id = $1", [id])
    return result[0] ? this.mapToRoute(result[0]) : null
  }

  async findByYear(year: number): Promise<Route[]> {
    const result = await this.sql("SELECT * FROM routes WHERE year = $1 ORDER BY route_id", [year])
    return result.map(this.mapToRoute)
  }

  async setBaseline(id: string): Promise<void> {
    const route = await this.findById(id)
    if (!route) throw new Error("Route not found")

    await this.sql("UPDATE routes SET is_baseline = false WHERE year = $1", [route.year])
    await this.sql("UPDATE routes SET is_baseline = true WHERE id = $1", [id])
  }

  async getBaseline(year: number): Promise<Route | null> {
    const result = await this.sql("SELECT * FROM routes WHERE year = $1 AND is_baseline = true", [year])
    return result[0] ? this.mapToRoute(result[0]) : null
  }

  private mapToRoute(row: any): Route {
    return {
      id: row.id,
      routeId: row.route_id,
      vesselType: row.vessel_type,
      fuelType: row.fuel_type,
      year: row.year,
      ghgIntensity: row.ghg_intensity,
      fuelConsumption: row.fuel_consumption,
      distance: row.distance,
      totalEmissions: row.total_emissions,
      isBaseline: row.is_baseline,
      createdAt: new Date(row.created_at),
    }
  }
}
