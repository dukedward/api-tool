import { NextResponse } from "next/server";
import { getClickHouse } from "@/lib/clickhouse";
import { mockTopEndpoints } from "@/components/api-security/mockData";

export async function GET(req) {
    const url = new URL(req.url);
    const tenant = url.searchParams.get("tenant") || "acme-prod";
    const env = url.searchParams.get("env") || "prod";
    return NextResponse.json({ data: mockTopEndpoints });

    //   const ch = getClickHouse();
    //   if (!ch) return NextResponse.json({ data: mockTopEndpoints });

    //   const query = `
    //   select
    //     concat(method, ' ', normalized_path) as endpoint,
    //     count() / 5 as rpm,
    //     quantileExact(0.95)(latency_ms) as p95,
    //     round(100.0 * sum(status_code >= 400) / greatest(count(),1), 2) as err
    //   from api_events
    //   where tenant_id = {tenant:String}
    //     and env = {env:String}
    //     and ts >= now() - interval 25 minute
    //   group by endpoint
    //   order by rpm desc
    //   limit 10
    // `;

    //   const rs = await ch.query({
    //       query,
    //       query_params: { tenant, env },
    //       format: "JSONEachRow",
    //   });

    //   const rows = (await rs.json()) as Array<{ endpoint: string; rpm: number; p95: number; err: number }>;
    //   return NextResponse.json({ data: rows });
}