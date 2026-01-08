import { NextResponse } from "next/server";
import { getClickHouse } from "@/lib/clickhouse";
import { mockTrafficSeries } from "@/components/api-security/mockData";

export async function GET(req) {
    const url = new URL(req.url);
    const tenant = url.searchParams.get("tenant") || "acme-prod";
    const env = url.searchParams.get("env") || "prod";
    return NextResponse.json({ data: mockTrafficSeries });

    //   const ch = getClickHouse();
    //   if (!ch) return NextResponse.json({ data: mockTrafficSeries });

    //   // last 60 minutes bucketed by 5 minutes
    //   const query = `
    //   select
    //     formatDateTime(toStartOfInterval(ts, interval 5 minute), '%H:%M') as t,
    //     count() / 5 as rpm,
    //     round(100.0 * sum(status_code >= 400) / greatest(count(),1), 2) as err,
    //     quantileExact(0.95)(latency_ms) as p95
    //   from api_events
    //   where tenant_id = {tenant:String}
    //     and env = {env:String}
    //     and ts >= now() - interval 60 minute
    //   group by t
    //   order by t
    // `;

    //   const rs = await ch.query({
    //       query,
    //       query_params: { tenant, env },
    //       format: "JSONEachRow",
    //   });

    //   const rows = (await rs.json()) as Array<{ t: string; rpm: number; err: number; p95: number }>;
    //   return NextResponse.json({ data: rows });
}