import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/db";

const mockRules = [
    {
        id: "rule_001",
        name: "Credential Stuffing — /login",
        description: "Trigger when IP exceeds 300 login attempts/min OR 401 rate > 80%",
        severity: "Critical",
        enabled: true,
    },
    {
        id: "rule_002",
        name: "Injection Patterns — query/body",
        description: "Detect SQLi/cmd injection/path traversal patterns",
        severity: "High",
        enabled: true,
    },
    {
        id: "rule_003",
        name: "Shadow API — not in baseline",
        description: "Normalized route not present in uploaded OpenAPI spec",
        severity: "High",
        enabled: true,
    },
];

export async function GET(req) {
    const url = new URL(req.url);
    const tenant = url.searchParams.get("tenant") || "acme-prod";
    return NextResponse.json({ data: mockRules });

    // const pool = getPgPool();
    // if (!pool) return NextResponse.json({ data: mockRules });

    // const { rows } = await pool.query(
    //     `select id, name, description, severity, enabled
    //  from rules
    //  where tenant_id = $1
    //  order by severity desc, name asc`,
    //     [tenant]
    // );

    // return NextResponse.json({ data: rows });
}