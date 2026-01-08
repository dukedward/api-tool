import { Pool } from "pg";
import { env, hasPostgres } from "./env";

let pool = null;

export function getPgPool() {
    if (!hasPostgres) return null;
    if (!pool) {
        pool = new Pool({
            connectionString: env.DATABASE_URL,
            max: 10,
        });
    }
    return pool;
}