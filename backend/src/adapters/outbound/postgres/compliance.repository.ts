// PostgreSQL Compliance Balance Repository

import { neon } from "@neondatabase/serverless"
import type { ComplianceBalance } from "../../../core/domain/entities"
import type { ComplianceBalanceRepository } from "../../../core/domain/ports"

export class PostgresComplianceBalanceRepository implements ComplianceBalanceRepository {
  private sql: any

  constructor(databaseUrl: string) {
    this.sql = neon(databaseUrl)
  }

  async save(cb: ComplianceBalance): Promise<void> {
    await this.sql(
      `INSERT INTO ship_compliance (id, ship_id, year, cb_gco2eq, calculated_at)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (ship_id, year) DO UPDATE SET cb_gco2eq = $4, calculated_at = $5`,
      [crypto.randomUUID(), cb.shipId, cb.year, cb.cbGco2eq, new Date()],
    )
  }

  async findByShipAndYear(shipId: string, year: number): Promise<ComplianceBalance | null> {
    const result = await this.sql("SELECT * FROM ship_compliance WHERE ship_id = $1 AND year = $2", [shipId, year])
    return result[0] ? this.mapToComplianceBalance(result[0]) : null
  }

  private mapToComplianceBalance(row: any): ComplianceBalance {
    return {
      shipId: row.ship_id,
      year: row.year,
      cbGco2eq: row.cb_gco2eq,
      calculatedAt: new Date(row.calculated_at),
    }
  }
}
