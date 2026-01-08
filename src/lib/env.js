import { z } from "zod";

const EnvSchema = z.object({
    DATABASE_URL: z.string().optional(),
    CLICKHOUSE_URL: z.string().optional(),
    CLICKHOUSE_USER: z.string().optional(),
    CLICKHOUSE_PASSWORD: z.string().optional(),
    CLICKHOUSE_DATABASE: z.string().optional(),
});

export const env = EnvSchema.parse({
    DATABASE_URL: process.env.DATABASE_URL,
    CLICKHOUSE_URL: process.env.CLICKHOUSE_URL,
    CLICKHOUSE_USER: process.env.CLICKHOUSE_USER,
    CLICKHOUSE_PASSWORD: process.env.CLICKHOUSE_PASSWORD,
    CLICKHOUSE_DATABASE: process.env.CLICKHOUSE_DATABASE,
});

export const hasPostgres = Boolean(env.DATABASE_URL);
export const hasClickHouse = Boolean(env.CLICKHOUSE_URL && env.CLICKHOUSE_DATABASE);