// Use case: Handle banking of positive CB

import type { BankRepository, ComplianceBalanceRepository } from "../domain/ports"

export interface BankingRequest {
  shipId: string
  year: number
  amount: number
}

export interface BankingResult {
  cbBefore: number
  applied: number
  cbAfter: number
}

export class BankingUseCase {
  constructor(
    private bankRepository: BankRepository,
    private cbRepository: ComplianceBalanceRepository,
  ) {}

  async bank(request: BankingRequest): Promise<BankingResult> {
    const cb = await this.cbRepository.findByShipAndYear(request.shipId, request.year)
    if (!cb || cb.cbGco2eq <= 0) {
      throw new Error("Cannot bank negative or zero CB")
    }

    await this.bankRepository.save({
      id: crypto.randomUUID(),
      shipId: request.shipId,
      year: request.year,
      amountGco2eq: request.amount,
      bankedAt: new Date(),
    })

    return {
      cbBefore: cb.cbGco2eq,
      applied: request.amount,
      cbAfter: cb.cbGco2eq - request.amount,
    }
  }

  async applyBanked(shipId: string, year: number, amount: number): Promise<BankingResult> {
    const banked = await this.bankRepository.getTotalBanked(shipId, year)
    if (amount > banked) {
      throw new Error("Cannot apply more than banked amount")
    }

    const cb = await this.cbRepository.findByShipAndYear(shipId, year)
    if (!cb) {
      throw new Error("No CB record found")
    }

    return {
      cbBefore: cb.cbGco2eq,
      applied: amount,
      cbAfter: cb.cbGco2eq + amount,
    }
  }
}
