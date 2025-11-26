-- Initialize database schema for FuelEU Maritime

CREATE TABLE IF NOT EXISTS routes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  route_id VARCHAR(10) NOT NULL,
  vessel_type VARCHAR(50) NOT NULL,
  fuel_type VARCHAR(20) NOT NULL,
  year INTEGER NOT NULL,
  ghg_intensity DECIMAL(10, 4) NOT NULL,
  fuel_consumption DECIMAL(10, 2) NOT NULL,
  distance INTEGER NOT NULL,
  total_emissions DECIMAL(10, 2) NOT NULL,
  is_baseline BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(route_id, year)
);

CREATE TABLE IF NOT EXISTS ship_compliance (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ship_id VARCHAR(50) NOT NULL,
  year INTEGER NOT NULL,
  cb_gco2eq DECIMAL(15, 2) NOT NULL,
  calculated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(ship_id, year)
);

CREATE TABLE IF NOT EXISTS bank_entries (
  id UUID PRIMARY KEY,
  ship_id VARCHAR(50) NOT NULL,
  year INTEGER NOT NULL,
  amount_gco2eq DECIMAL(15, 2) NOT NULL,
  banked_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pools (
  id UUID PRIMARY KEY,
  year INTEGER NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS pool_members (
  id UUID PRIMARY KEY,
  pool_id UUID NOT NULL REFERENCES pools(id),
  ship_id VARCHAR(50) NOT NULL,
  cb_before DECIMAL(15, 2) NOT NULL,
  cb_after DECIMAL(15, 2) NOT NULL
);

-- Seed data
INSERT INTO routes (route_id, vessel_type, fuel_type, year, ghg_intensity, fuel_consumption, distance, total_emissions, is_baseline)
VALUES 
  ('R001', 'Container', 'HFO', 2024, 91.0, 5000, 12000, 4500, true),
  ('R002', 'BulkCarrier', 'LNG', 2024, 88.0, 4800, 11500, 4200, false),
  ('R003', 'Tanker', 'MGO', 2024, 93.5, 5100, 12500, 4700, false),
  ('R004', 'RoRo', 'HFO', 2025, 89.2, 4900, 11800, 4300, false),
  ('R005', 'Container', 'LNG', 2025, 90.5, 4950, 11900, 4400, false)
ON CONFLICT DO NOTHING;

-- Sample compliance records
INSERT INTO ship_compliance (id, ship_id, year, cb_gco2eq)
VALUES 
  (gen_random_uuid(), 'SHIP001', 2024, 150000),
  (gen_random_uuid(), 'SHIP002', 2024, -50000),
  (gen_random_uuid(), 'SHIP001', 2025, 175000)
ON CONFLICT DO NOTHING;
