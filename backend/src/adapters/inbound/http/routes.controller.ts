// HTTP routes controller (Express adapter)

import { Router, type Request, type Response } from "express"
import type { RouteRepository } from "../../../core/domain/ports"
import { ComputeComparisonUseCase } from "../../../core/application/compute-comparison"

export function createRouteController(routeRepository: RouteRepository): Router {
  const router = Router()
  const computeComparison = new ComputeComparisonUseCase(routeRepository)

  router.get("/", async (req: Request, res: Response) => {
    try {
      const routes = await routeRepository.findAll()
      res.json(routes)
    } catch (error) {
      res.status(500).json({ error: String(error) })
    }
  })

  router.post("/:id/baseline", async (req: Request, res: Response) => {
    try {
      await routeRepository.setBaseline(req.params.id)
      res.json({ success: true })
    } catch (error) {
      res.status(500).json({ error: String(error) })
    }
  })

  router.get("/comparison", async (req: Request, res: Response) => {
    try {
      const year = Number.parseInt(req.query.year as string) || new Date().getFullYear()
      const result = await computeComparison.execute(year)
      res.json(result)
    } catch (error) {
      res.status(400).json({ error: String(error) })
    }
  })

  return router
}
