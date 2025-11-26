// Express server setup

import express, { type Express } from "express"
import { createRouteController } from "../adapters/inbound/http/routes.controller"
import { createComplianceController } from "../adapters/inbound/http/compliance.controller"
import { createBankingController } from "../adapters/inbound/http/banking.controller"
import { createPoolingController } from "../adapters/inbound/http/pooling.controller"
import { PostgresRouteRepository } from "../adapters/outbound/postgres/route.repository"
import { PostgresComplianceBalanceRepository } from "../adapters/outbound/postgres/compliance.repository"
import { PostgresBankRepository } from "../adapters/outbound/postgres/bank.repository"
import { PostgresPoolRepository } from "../adapters/outbound/postgres/pool.repository"

export function createServer(databaseUrl: string): Express {
  const app = express()
  app.use(express.json())

  // Initialize repositories
  const routeRepository = new PostgresRouteRepository(databaseUrl)
  const cbRepository = new PostgresComplianceBalanceRepository(databaseUrl)
  const bankRepository = new PostgresBankRepository(databaseUrl)
  const poolRepository = new PostgresPoolRepository(databaseUrl)

  // Register routes
  app.use("/routes", createRouteController(routeRepository))
  app.use("/compliance", createComplianceController(cbRepository, routeRepository, bankRepository))
  app.use("/banking", createBankingController(bankRepository, cbRepository))
  app.use("/pools", createPoolingController(poolRepository))

  // Health check
  app.get("/health", (req, res) => {
    res.json({ status: "ok" })
  })

  return app
}
