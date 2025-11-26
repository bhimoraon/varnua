// Backend entry point

import { createServer } from "./infrastructure/server"

const databaseUrl = process.env.DATABASE_URL
if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is required")
}

const app = createServer(databaseUrl)
const port = Number.parseInt(process.env.PORT || "3001")

app.listen(port, () => {
  console.log(`FuelEU Maritime API running on http://localhost:${port}`)
})
