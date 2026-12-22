-- Neon PostgreSQL Schema untuk WRAPKITA
CREATE TABLE IF NOT EXISTS orders (
  id BIGSERIAL PRIMARY KEY,
  order_code VARCHAR(20) NOT NULL UNIQUE,
  customer_name VARCHAR(120) NOT NULL,
  customer_phone VARCHAR(30) NOT NULL,
  order_type VARCHAR(20) NOT NULL CHECK (order_type IN ('pickup', 'dinein', 'delivery')),
  customer_address TEXT,
  payment_method VARCHAR(20) NOT NULL CHECK (payment_method IN ('tng', 'fpx')),
  fpx_bank VARCHAR(80),
  items JSONB NOT NULL,
  subtotal NUMERIC(10, 2) NOT NULL,
  packaging_fee NUMERIC(10, 2) NOT NULL DEFAULT 1.00,
  total_amount NUMERIC(10, 2) NOT NULL,
  status VARCHAR(30) NOT NULL DEFAULT 'paid',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_orders_created_at ON orders (created_at DESC);
