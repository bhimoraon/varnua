// PostgreSQL Bank Repository

import { neon } from "@neondatabase/serverless"
import type { BankEntry } from "../../../core/domain/entities"
import type { BankRepository } from "../../../core/domain/ports"

export class PostgresBankRepository implements BankRepository {
  private sql: any

  constructor(databaseUrl: string) {
    this.sql = neon(databaseUrl)
  }

  async save(entry: BankEntry): Promise<void> {
    await this.sql(
      `INSERT INTO bank_entries (id, ship_id, year, amount_gco2eq, banked_at)
       VALUES ($1, $2, $3, $4, $5)`,
      [entry.id, entry.shipId, entry.year, entry.amountGco2eq, entry.bankedAt],
    )
  }

  async findByShip(shipId: string, year: number): Promise<BankEntry[]> {
    const result = await this.sql(
      "SELECT * FROM bank_entries WHERE ship_id = $1 AND year = $2 ORDER BY banked_at DESC",
      [shipId, year],
    )
    return result.map(this.mapToBankEntry)
  }

  async getTotalBanked(shipId: string, year: number): Promise<number> {
    const result = await this.sql(
      "SELECT COALESCE(SUM(amount_gco2eq), 0) as total FROM bank_entries WHERE ship_id = $1 AND year = $2",
      [shipId, year],
    )
    return result[0]?.total || 0
  }

  private mapToBankEntry(row: any): BankEntry {
    return {
      id: row.id,
      shipId: row.ship_id,
      year: row.year,
      amountGco2eq: row.amount_gco2eq,
      bankedAt: new Date(row.banked_at),
    }
  }
}
