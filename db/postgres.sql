-- postgres.sql
-- Tenants
create table if not exists tenants (
  id text primary key,
  name text not null,
  created_at timestamptz not null default now()
);

-- Rules (control-plane)
create table if not exists rules (
  id text primary key,
  tenant_id text not null references tenants(id) on delete cascade,
  name text not null,
  description text not null,
  severity text not null check (severity in ('Critical','High','Medium','Low','Info')),
  enabled boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Alerts (control-plane)
create table if not exists alerts (
  id text primary key,
  tenant_id text not null references tenants(id) on delete cascade,
  ts timestamptz not null,
  severity text not null check (severity in ('Critical','High','Medium','Low','Info')),
  type text not null,
  endpoint text not null,
  actor text not null,
  evidence text not null,
  status text not null check (status in ('Open','Investigate','Resolved')),
  recommendation text not null,
  created_at timestamptz not null default now()
);

-- Inventory (baseline/discovered)
create table if not exists api_inventory (
  id text primary key,
  tenant_id text not null references tenants(id) on delete cascade,
  method text not null,
  route text not null,
  class text not null check (class in ('Known','Discovered')),
  auth text not null,
  sensitivity text not null,
  owner text not null,
  last_seen timestamptz not null default now()
);

-- Helpful indexes
create index if not exists idx_alerts_tenant_ts on alerts(tenant_id, ts desc);
create index if not exists idx_inventory_tenant_class on api_inventory(tenant_id, class);
create index if not exists idx_rules_tenant_enabled on rules(tenant_id, enabled);