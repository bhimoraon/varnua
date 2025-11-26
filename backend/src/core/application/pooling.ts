// Use case: Handle Fuel EU Article 21 Pooling

import type { PoolRepository } from "../domain/ports"
import type { Pool, PoolMember } from "../domain/entities"

export interface PoolMemberInput {
  shipId: string
  cbBefore: number
}

export interface PoolingRequest {
  year: number
  members: PoolMemberInput[]
}

export interface PoolingResult {
  poolId: string
  poolSum: number
  members: Array<{
    shipId: string
    cbBefore: number
    cbAfter: number
  }>
}

export class PoolingUseCase {
  constructor(private poolRepository: PoolRepository) {}

  validatePool(members: PoolMemberInput[]): boolean {
    const sum = members.reduce((acc, m) => acc + m.cbBefore, 0)
    if (sum < 0) return false

    // Validate constraints
    return members.every((m) => {
      const isDeficit = m.cbBefore < 0
      return !isDeficit || m.cbBefore <= 0 // Deficit can't exit worse
    })
  }

  allocateCBGreedy(members: PoolMemberInput[]): PoolMemberInput[] {
    const sorted = [...members].sort((a, b) => b.cbBefore - a.cbBefore)
    const allocated = sorted.map((m) => ({ ...m }))

    for (let i = 0; i < allocated.length; i++) {
      if (allocated[i].cbBefore <= 0) {
        for (let j = 0; j < i; j++) {
          if (allocated[j].cbBefore > 0) {
            const transfer = Math.min(allocated[j].cbBefore, Math.abs(allocated[i].cbBefore))
            allocated[j].cbBefore -= transfer
            allocated[i].cbBefore += transfer
          }
        }
      }
    }

    return allocated
  }

  async createPool(request: PoolingRequest): Promise<PoolingResult> {
    if (!this.validatePool(request.members)) {
      throw new Error("Invalid pool: constraints violated")
    }

    const allocated = this.allocateCBGreedy(request.members)
    const poolId = crypto.randomUUID()

    const pool: Pool = {
      id: poolId,
      year: request.year,
      createdAt: new Date(),
    }

    const poolMembers: PoolMember[] = allocated.map((m) => ({
      id: crypto.randomUUID(),
      poolId,
      shipId: m.shipId,
      cbBefore: request.members.find((orig) => orig.shipId === m.shipId)!.cbBefore,
      cbAfter: m.cbBefore,
    }))

    await this.poolRepository.save(pool)
    await this.poolRepository.saveMembers(poolMembers)

    const poolSum = allocated.reduce((acc, m) => acc + m.cbBefore, 0)

    return {
      poolId,
      poolSum,
      members: poolMembers.map((m) => ({
        shipId: m.shipId,
        cbBefore: m.cbBefore,
        cbAfter: m.cbAfter,
      })),
    }
  }
}
