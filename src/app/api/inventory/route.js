import { NextResponse } from "next/server";
import { getPgPool } from "@/lib/db";
import { mockInventory } from "@/components/api-security/mockData";

export async function GET(req) {
    const url = new URL(req.url);
    const tenant = url.searchParams.get("tenant") || "acme-prod";
    return NextResponse.json({ data: mockInventory });

    // const pool = getPgPool();
    // if (!pool) return NextResponse.json({ data: mockInventory });

    // const { rows } = await pool.query(
    //     `select
    //   id, method, route, class, auth, sensitivity, owner,
    //   to_char(last_seen, 'HH24:MI') as "lastSeen"
    //  from api_inventory
    //  where tenant_id = $1
    //  order by class desc, last_seen desc
    //  limit 500`,
    //     [tenant]
    // );

    // return NextResponse.json({ data: rows });
}