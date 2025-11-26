// PostgreSQL Pool Repository

import { neon } from "@neondatabase/serverless"
import type { Pool, PoolMember } from "../../../core/domain/entities"
import type { PoolRepository } from "../../../core/domain/ports"

export class PostgresPoolRepository implements PoolRepository {
  private sql: any

  constructor(databaseUrl: string) {
    this.sql = neon(databaseUrl)
  }

  async save(pool: Pool): Promise<void> {
    await this.sql("INSERT INTO pools (id, year, created_at) VALUES ($1, $2, $3)", [pool.id, pool.year, pool.createdAt])
  }

  async saveMembers(members: PoolMember[]): Promise<void> {
    for (const member of members) {
      await this.sql(
        `INSERT INTO pool_members (id, pool_id, ship_id, cb_before, cb_after)
         VALUES ($1, $2, $3, $4, $5)`,
        [member.id, member.poolId, member.shipId, member.cbBefore, member.cbAfter],
      )
    }
  }

  async findById(id: string): Promise<Pool | null> {
    const result = await this.sql("SELECT * FROM pools WHERE id = $1", [id])
    return result[0] ? this.mapToPool(result[0]) : null
  }

  async getMembers(poolId: string): Promise<PoolMember[]> {
    const result = await this.sql("SELECT * FROM pool_members WHERE pool_id = $1", [poolId])
    return result.map(this.mapToPoolMember)
  }

  private mapToPool(row: any): Pool {
    return {
      id: row.id,
      year: row.year,
      createdAt: new Date(row.created_at),
    }
  }

  private mapToPoolMember(row: any): PoolMember {
    return {
      id: row.id,
      poolId: row.pool_id,
      shipId: row.ship_id,
      cbBefore: row.cb_before,
      cbAfter: row.cb_after,
    }
  }
}
