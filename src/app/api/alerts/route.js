import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/db";
import { mockAlerts } from "@/components/api-security/mockData";

export async function GET(req) {
    const url = new URL(req.url);
    const tenant = url.searchParams.get("tenant") || "acme-prod";
    return NextResponse.json({ data: mockAlerts });

    // const pool = getPgPool();
    // if (!pool) return NextResponse.json({ data: mockAlerts });

    // const { rows } = await pool.query(
    //     `select
    //     id,
    //     to_char(ts, 'YYYY-MM-DD HH24:MI:SS') as ts,
    //     severity,
    //     type,
    //     endpoint,
    //     actor,
    //     evidence,
    //     status,
    //     recommendation
    //     from alerts
    //     where tenant_id = $1
    //     order by ts desc
    //     limit 200`,
    //     [tenant]
    // );

    // return NextResponse.json({ data: rows });
}