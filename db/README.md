# Database Schemas

## Postgres (Control Plane)
Stores:
- Tenants
- Rules
- Alerts
- API inventory

Apply:
```bash
psql $DATABASE_URL -f postgres.sql