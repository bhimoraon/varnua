// Compliance controller for CB endpoints

import { Router, type Request, type Response } from "express"
import type { ComplianceBalanceRepository, RouteRepository } from "../../../core/domain/ports"
import type { BankRepository } from "../../../core/domain/ports"
import { ComputeCBUseCase } from "../../../core/application/compute-cb"

export function createComplianceController(
  cbRepository: ComplianceBalanceRepository,
  routeRepository: RouteRepository,
  bankRepository: BankRepository,
): Router {
  const router = Router()
  const computeUseCase = new ComputeCBUseCase()

  router.get("/cb", async (req: Request, res: Response) => {
    try {
      const shipId = req.query.shipId as string
      const year = Number.parseInt(req.query.year as string) || new Date().getFullYear()

      const cb = await cbRepository.findByShipAndYear(shipId, year)
      if (!cb) {
        throw new Error("CB not found")
      }

      res.json(cb)
    } catch (error) {
      res.status(400).json({ error: String(error) })
    }
  })

  router.get("/adjusted-cb", async (req: Request, res: Response) => {
    try {
      const shipId = req.query.shipId as string
      const year = Number.parseInt(req.query.year as string) || new Date().getFullYear()

      const cb = await cbRepository.findByShipAndYear(shipId, year)
      if (!cb) {
        throw new Error("CB not found")
      }

      const banked = await bankRepository.getTotalBanked(shipId, year)
      const adjusted = computeUseCase.computeAdjustedCB(cb.cbGco2eq, banked)

      res.json({ shipId, year, adjustedCB: adjusted, baseCB: cb.cbGco2eq, banked })
    } catch (error) {
      res.status(400).json({ error: String(error) })
    }
  })

  return router
}
