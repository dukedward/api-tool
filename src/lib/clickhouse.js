import { createClient } from "@clickhouse/client";
import { hasClickHouse } from "./env";

let ch = null;

export function getClickHouse() {
    if (!hasClickHouse) return null;
    if (!ch) {
        ch = createClient({
            url,
            username,
            password,
            database,
        });
    }
    return ch;
}