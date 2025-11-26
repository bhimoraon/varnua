// Pooling controller

import { Router, type Request, type Response } from "express"
import type { PoolRepository } from "../../../core/domain/ports"
import { PoolingUseCase } from "../../../core/application/pooling"

export function createPoolingController(poolRepository: PoolRepository): Router {
  const router = Router()
  const poolingUseCase = new PoolingUseCase(poolRepository)

  router.post("/", async (req: Request, res: Response) => {
    try {
      const { year, members } = req.body
      const result = await poolingUseCase.createPool({ year, members })
      res.json(result)
    } catch (error) {
      res.status(400).json({ error: String(error) })
    }
  })

  return router
}
