-- clickhouse.sql
create database if not exists apisec;

create table if not exists apisec.api_events (
  ts DateTime64(3),
  tenant_id String,
  env LowCardinality(String),
  method LowCardinality(String),
  path String,
  normalized_path String,
  status_code UInt16,
  latency_ms UInt32,
  ip String,
  user_id String,
  api_key_id String,
  user_agent String,
  request_bytes UInt32,
  response_bytes UInt32
)
engine = MergeTree
partition by toDate(ts)
order by (tenant_id, env, ts, normalized_path, method)
ttl toDate(ts) + interval 30 day;

-- Optional: materialized view / projections later