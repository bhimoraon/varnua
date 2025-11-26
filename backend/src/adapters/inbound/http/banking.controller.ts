// Banking controller

import { Router, type Request, type Response } from "express"
import type { BankRepository, ComplianceBalanceRepository } from "../../../core/domain/ports"
import { BankingUseCase } from "../../../core/application/banking"

export function createBankingController(
  bankRepository: BankRepository,
  cbRepository: ComplianceBalanceRepository,
): Router {
  const router = Router()
  const bankingUseCase = new BankingUseCase(bankRepository, cbRepository)

  router.post("/bank", async (req: Request, res: Response) => {
    try {
      const { shipId, year, amount } = req.body
      const result = await bankingUseCase.bank({ shipId, year, amount })
      res.json(result)
    } catch (error) {
      res.status(400).json({ error: String(error) })
    }
  })

  router.post("/apply", async (req: Request, res: Response) => {
    try {
      const { shipId, year, amount } = req.body
      const result = await bankingUseCase.applyBanked(shipId, year, amount)
      res.json(result)
    } catch (error) {
      res.status(400).json({ error: String(error) })
    }
  })

  return router
}
