# FuelEU Maritime Compliance Platform

A full-stack implementation of a Fuel EU Maritime compliance dashboard built with hexagonal architecture.

## Overview

This platform manages routes, compliance balance (CB), banking, and pooling operations according to the Fuel EU Directive specifications.

## Architecture

### Backend (Node.js + TypeScript + PostgreSQL)

\`\`\`
src/
  core/
    domain/       # Entities and business rules
    application/  # Use cases (ComputeCB, Banking, Pooling, etc.)
    ports/        # Repository interfaces
  adapters/
    inbound/http/ # Express controllers
    outbound/postgres/ # Repository implementations
  infrastructure/
    db/          # Database setup
    server.ts    # Express configuration
\`\`\`

### Frontend (React + TypeScript + Next.js)

\`\`\`
src/
  core/
    domain/      # Domain entities
    ports/       # API port interface
  adapters/
    api.client.ts # API client implementation
  components/   # Tab components
  app/          # Next.js pages
\`\`\`

## Key Features

- **Routes Management**: View, filter, and set baseline routes
- **Comparison Analysis**: Compare baseline vs current ghg intensity with compliance status
- **Banking (Article 20)**: Bank positive compliance balance for future use
- **Pooling (Article 21)**: Create pools with member allocations and constraints

## Setup & Installation

### Backend

\`\`\`bash
cd backend
npm install
# Set DATABASE_URL environment variable
npm run dev
\`\`\`

### Frontend

\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`

## Database

Create PostgreSQL database and run migration:

\`\`\`bash
psql -U postgres -d fueleu_maritime -f backend/scripts/init.sql
\`\`\`

## API Endpoints

- `GET /routes` - List all routes
- `POST /routes/:id/baseline` - Set baseline route
- `GET /routes/comparison?year=2024` - Get comparison data
- `GET /compliance/cb?shipId=SHIP001&year=2024` - Get compliance balance
- `POST /banking/bank` - Bank positive surplus
- `POST /banking/apply` - Apply banked amount
- `POST /pools` - Create pool

## Testing

\`\`\`bash
npm run test
\`\`\`

## Design Patterns

- **Hexagonal Architecture**: Core logic separated from frameworks
- **Dependency Inversion**: Ports define contracts, adapters implement
- **Use Cases**: Application layer handles business logic
- **Repository Pattern**: Data access abstracted through repositories
