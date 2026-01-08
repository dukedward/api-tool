"use client";

import React, { useMemo, useState } from "react";
import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import {
    AlertTriangle,
    Bell,
    Filter,
    Shield,
    Activity,
    Globe,
    Search,
    Settings,
    ChevronDown,
    CheckCircle2,
    XCircle,
    Zap,
    Radar,
    Database,
    Timer,
    ListChecks,
} from "lucide-react";
import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    CartesianGrid,
    BarChart,
    Bar,
} from "recharts";

import {
    mockAlerts,
    mockInventory,
    mockTopEndpoints,
    mockTrafficSeries,
    severityOrder,
} from "./mockData";
import { Metric, SevBadge, StatusPill } from "./uiBits";
import { useAlerts, useInventory, useRules, useTraffic, useTopEndpoints } from "./hooks";
import { ThemeToggle } from "@/components/theme-toggle";
import { useTheme } from "next-themes";

function ThemedTooltip({
    active,
    payload,
    label,
    isDark,
}) {
    if (!active || !payload?.length) return null;

    return (
        <div
            style={{
                background: isDark ? "#0b0f19" : "#ffffff",
                color: isDark ? "#f9fafb" : "#111827",
                border: `1px solid ${isDark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.12)"}`,
                borderRadius: 12,
                padding: "10px 12px",
                boxShadow: isDark
                    ? "0 10px 30px rgba(0,0,0,0.55)"
                    : "0 10px 30px rgba(0,0,0,0.15)",
            }}
        >
            <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 6 }}>{label}</div>
            <div style={{ display: "grid", gap: 4 }}>
                {payload.map((p, idx) => (
                    <div key={idx} style={{ fontSize: 13, display: "flex", justifyContent: "space-between", gap: 12 }}>
                        <span style={{ opacity: 0.9 }}>{p.name}</span>
                        <span style={{ fontWeight: 600 }}>{p.value}</span>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default function ApiSecurityConsoleMock() {
    const [tenant, setTenant] = useState("acme-prod");
    const [env, setEnv] = useState("prod");
    const [search, setSearch] = useState("");
    const [sev, setSev] = useState("All");
    const [status, setStatus] = useState("All");

    const alertsQ = useAlerts(tenant);
    const invQ = useInventory(tenant);
    const rulesQ = useRules(tenant);
    const trafficQ = useTraffic(tenant, env);
    const topQ = useTopEndpoints(tenant, env);

    const { theme, resolvedTheme } = useTheme();
    // resolvedTheme is safer (handles "system")
    const isDark = resolvedTheme === "dark";

    const filteredAlerts = useMemo(() => {
        return [...mockAlerts]
            .filter((a) => (sev === "All" ? true : a.severity === sev))
            .filter((a) => (status === "All" ? true : a.status === status))
            .filter((a) => {
                if (!search.trim()) return true;
                const s = search.toLowerCase();
                return (
                    a.type.toLowerCase().includes(s) ||
                    a.endpoint.toLowerCase().includes(s) ||
                    a.actor.toLowerCase().includes(s) ||
                    a.evidence.toLowerCase().includes(s)
                );
            })
            .sort(
                (a, b) =>
                    (severityOrder[b.severity] ?? 0) - (severityOrder[a.severity] ?? 0)
            );
    }, [search, sev, status]);

    const discoveredCount = mockInventory.filter(
        (i) => i.class === "Discovered"
    ).length;
    const openAlerts = mockAlerts.filter((a) => a.status !== "Resolved").length;

    return (
        <div className="min-h-screen bg-background">
            {/* Top bar */}
            <div className="sticky top-0 z-20 border-b bg-background/80 backdrop-blur">
                <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-2xl border shadow-sm">
                            <Shield className="h-5 w-5" />
                        </div>
                        <div>
                            <div className="text-sm text-muted-foreground">
                                API Security Console
                            </div>
                            <div className="text-base font-semibold">
                                Monitor • Detect • Respond
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Select value={tenant} onValueChange={setTenant}>
                            <SelectTrigger className="w-45 rounded-2xl">
                                <SelectValue placeholder="Tenant" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="acme-prod">acme-corp</SelectItem>
                                <SelectItem value="beta-prod">beta-inc</SelectItem>
                                <SelectItem value="demo-sandbox">demo-sandbox</SelectItem>
                            </SelectContent>
                        </Select>

                        <Select value={env} onValueChange={setEnv}>
                            <SelectTrigger className="w-32.5 rounded-2xl">
                                <SelectValue placeholder="Environment" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="prod">Production</SelectItem>
                                <SelectItem value="stage">Staging</SelectItem>
                                <SelectItem value="dev">Dev</SelectItem>
                            </SelectContent>
                        </Select>

                        <Button variant="outline" className="rounded-2xl gap-2">
                            <Bell className="h-4 w-4" /> Alerts
                            <Badge
                                className="ml-1"
                                variant={openAlerts > 0 ? "secondary" : "outline"}
                            >
                                {openAlerts}
                            </Badge>
                        </Button>

                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="outline" className="rounded-2xl gap-2">
                                    <Settings className="h-4 w-4" />
                                    Settings
                                    <ChevronDown className="h-4 w-4" />
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                                <DropdownMenuLabel>Control Plane</DropdownMenuLabel>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>Ingestion Keys</DropdownMenuItem>
                                <DropdownMenuItem>OpenAPI Baselines</DropdownMenuItem>
                                <DropdownMenuItem>Rules & Policies</DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem>Integrations (SIEM/SOAR)</DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>

                        <ThemeToggle />
                    </div>
                </div>
            </div>

            <div className="mx-auto grid max-w-7xl gap-4 px-4 py-6">
                {/* KPI row */}
                <div className="grid gap-4 md:grid-cols-4">
                    <Metric
                        title="Requests / Minute"
                        value="6,400"
                        sub="+12% vs last 30m"
                        icon={Activity}
                    />
                    <Metric title="Error Rate" value="2.4%" sub="Auth errors spiking" icon={XCircle} />
                    <Metric
                        title="p95 Latency"
                        value="300 ms"
                        sub="Payments endpoint degraded"
                        icon={Timer}
                    />
                    <Metric
                        title="Shadow APIs"
                        value={`${discoveredCount}`}
                        sub="Discovered not in baseline"
                        icon={Radar}
                    />
                </div>

                {/* Charts */}
                <div className="grid gap-4 lg:grid-cols-3">
                    <Card className="rounded-2xl shadow-sm lg:col-span-2">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Globe className="h-5 w-5" />
                                Live Traffic
                            </CardTitle>
                            <CardDescription>
                                Requests per minute (RPM), error rate (%), and p95 latency (ms)
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="h-70 min-w-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={mockTrafficSeries} margin={{ left: 6, right: 6 }}>
                                    <CartesianGrid strokeDasharray="3 3" />
                                    <XAxis dataKey="t" />
                                    <YAxis />
                                    <Tooltip content={<ThemedTooltip isDark={isDark} />} />
                                    <Line type="monotone" dataKey="rpm" strokeWidth={2} dot={false} />
                                    <Line type="monotone" dataKey="err" strokeWidth={2} dot={false} />
                                    <Line type="monotone" dataKey="p95" strokeWidth={2} dot={false} />
                                </LineChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>

                    <Card className="rounded-2xl shadow-sm">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Database className="h-5 w-5" />
                                Top Endpoints
                            </CardTitle>
                            <CardDescription>Volume & performance hotspots</CardDescription>
                        </CardHeader>
                        <CardContent className="h-70 min-w-0">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart
                                    data={mockTopEndpoints}
                                    layout="vertical"
                                    margin={{ left: 10, right: 10 }}
                                >
                                    <CartesianGrid strokeDasharray="3 3" stroke={isDark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.1)"} />
                                    <XAxis type="number" />
                                    <YAxis dataKey="endpoint" type="category" width={130} tick={{ fill: isDark ? "#e5e7eb" : "#111827" }} />
                                    <Tooltip content={<ThemedTooltip isDark={isDark} />} />
                                    <Bar dataKey="rpm" fill={isDark ? "#ffffff" : "#000000"} radius={[4, 4, 4, 4]} />
                                </BarChart>
                            </ResponsiveContainer>
                        </CardContent>
                    </Card>
                </div>

                {/* Main tabs */}
                <Tabs defaultValue="alerts" className="w-full">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                        <TabsList className="rounded-2xl">
                            <TabsTrigger value="alerts" className="rounded-2xl">
                                Alerts
                            </TabsTrigger>
                            <TabsTrigger value="inventory" className="rounded-2xl">
                                API Inventory
                            </TabsTrigger>
                            <TabsTrigger value="rules" className="rounded-2xl">
                                Rules
                            </TabsTrigger>
                            <TabsTrigger value="investigate" className="rounded-2xl">
                                Investigate
                            </TabsTrigger>
                        </TabsList>

                        <div className="flex flex-col gap-2 md:flex-row md:items-center">
                            <div className="relative">
                                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                                <Input
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search alerts (endpoint, actor, evidence)"
                                    className="w-full rounded-2xl pl-9 md:w-90"
                                />
                            </div>

                            <Select value={sev} onValueChange={setSev}>
                                <SelectTrigger className="w-35 rounded-2xl">
                                    <SelectValue placeholder="Severity" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="All">All severities</SelectItem>
                                    <SelectItem value="Critical">Critical</SelectItem>
                                    <SelectItem value="High">High</SelectItem>
                                    <SelectItem value="Medium">Medium</SelectItem>
                                    <SelectItem value="Low">Low</SelectItem>
                                    <SelectItem value="Info">Info</SelectItem>
                                </SelectContent>
                            </Select>

                            <Select value={status} onValueChange={setStatus}>
                                <SelectTrigger className="w-35 rounded-2xl">
                                    <SelectValue placeholder="Status" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="All">All statuses</SelectItem>
                                    <SelectItem value="Open">Open</SelectItem>
                                    <SelectItem value="Investigate">Investigate</SelectItem>
                                    <SelectItem value="Resolved">Resolved</SelectItem>
                                </SelectContent>
                            </Select>

                            <Button variant="outline" className="rounded-2xl gap-2">
                                <Filter className="h-4 w-4" />
                                Advanced
                            </Button>
                        </div>
                    </div>

                    <TabsContent value="alerts" className="mt-4">
                        <Card className="rounded-2xl shadow-sm">
                            <CardHeader>
                                <CardTitle className="flex items-center justify-between">
                                    <span className="flex items-center gap-2">
                                        <AlertTriangle className="h-5 w-5" />
                                        Alert Queue
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <Button className="rounded-2xl">Create Case</Button>
                                        <Button variant="outline" className="rounded-2xl">
                                            Export
                                        </Button>
                                    </div>
                                </CardTitle>
                                <CardDescription>
                                    Alerts generated by Python detection workers (rules + anomaly scoring)
                                </CardDescription>
                            </CardHeader>
                            <CardContent>
                                <Table>
                                    <TableHeader>
                                        <TableRow>
                                            <TableHead>Time</TableHead>
                                            <TableHead>Severity</TableHead>
                                            <TableHead>Type</TableHead>
                                            <TableHead>Endpoint</TableHead>
                                            <TableHead>Actor</TableHead>
                                            <TableHead>Evidence</TableHead>
                                            <TableHead>Status</TableHead>
                                            <TableHead className="text-right">Actions</TableHead>
                                        </TableRow>
                                    </TableHeader>
                                    <TableBody>
                                        {filteredAlerts.map((a) => (
                                            <TableRow key={a.id} className="align-top">
                                                <TableCell className="whitespace-nowrap text-muted-foreground">
                                                    {a.ts}
                                                </TableCell>
                                                <TableCell>
                                                    <SevBadge sev={a.severity} />
                                                </TableCell>
                                                <TableCell className="font-medium">{a.type}</TableCell>
                                                <TableCell className="whitespace-nowrap">{a.endpoint}</TableCell>
                                                <TableCell className="max-w-55 truncate">{a.actor}</TableCell>
                                                <TableCell className="max-w-85">
                                                    <div className="text-sm">{a.evidence}</div>
                                                    <div className="mt-1 text-xs text-muted-foreground line-clamp-2">
                                                        {a.recommendation}
                                                    </div>
                                                </TableCell>
                                                <TableCell>
                                                    <StatusPill status={a.status} />
                                                </TableCell>
                                                <TableCell className="text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="outline" className="rounded-2xl">
                                                                Actions <ChevronDown className="ml-2 h-4 w-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end" className="w-56">
                                                            <DropdownMenuLabel>Respond</DropdownMenuLabel>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem>View evidence</DropdownMenuItem>
                                                            <DropdownMenuItem>Create SIEM event</DropdownMenuItem>
                                                            <DropdownMenuItem>Push WAF block (IP)</DropdownMenuItem>
                                                            <DropdownMenuSeparator />
                                                            <DropdownMenuItem>Mark Investigate</DropdownMenuItem>
                                                            <DropdownMenuItem>Mark Resolved</DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </TableCell>
                                            </TableRow>
                                        ))}
                                    </TableBody>
                                </Table>

                                <Separator className="my-4" />

                                <div className="flex flex-col items-start justify-between gap-3 md:flex-row md:items-center">
                                    <div className="text-sm text-muted-foreground">
                                        Showing {filteredAlerts.length} alert(s) for <b>{tenant}</b> in{" "}
                                        <b>{env}</b>
                                    </div>
                                    <div className="flex gap-2">
                                        <Button variant="outline" className="rounded-2xl">
                                            Prev
                                        </Button>
                                        <Button variant="outline" className="rounded-2xl">
                                            Next
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </TabsContent>

                    <TabsContent value="inventory" className="mt-4">
                        <div className="grid gap-4 lg:grid-cols-3">
                            <Card className="rounded-2xl shadow-sm lg:col-span-2">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <ListChecks className="h-5 w-5" />
                                        API Inventory
                                    </CardTitle>
                                    <CardDescription>
                                        Baseline from OpenAPI + discovered endpoints from observed traffic
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Table>
                                        <TableHeader>
                                            <TableRow>
                                                <TableHead>Method</TableHead>
                                                <TableHead>Route</TableHead>
                                                <TableHead>Class</TableHead>
                                                <TableHead>Auth</TableHead>
                                                <TableHead>Sensitivity</TableHead>
                                                <TableHead>Owner</TableHead>
                                                <TableHead>Last seen</TableHead>
                                                <TableHead className="text-right">Review</TableHead>
                                            </TableRow>
                                        </TableHeader>
                                        <TableBody>
                                            {mockInventory.map((i) => (
                                                <TableRow key={i.id}>
                                                    <TableCell className="font-medium">{i.method}</TableCell>
                                                    <TableCell className="font-mono text-sm">{i.route}</TableCell>
                                                    <TableCell>
                                                        <Badge
                                                            variant={i.class === "Discovered" ? "destructive" : "secondary"}
                                                        >
                                                            {i.class}
                                                        </Badge>
                                                    </TableCell>
                                                    <TableCell>{i.auth}</TableCell>
                                                    <TableCell>
                                                        <Badge variant="outline">{i.sensitivity}</Badge>
                                                    </TableCell>
                                                    <TableCell>{i.owner}</TableCell>
                                                    <TableCell className="text-muted-foreground">{i.lastSeen}</TableCell>
                                                    <TableCell className="text-right">
                                                        <Button variant="outline" className="rounded-2xl">
                                                            Review
                                                        </Button>
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </CardContent>
                            </Card>

                            <Card className="rounded-2xl shadow-sm">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Radar className="h-5 w-5" />
                                        Shadow API Triage
                                    </CardTitle>
                                    <CardDescription>
                                        Quick workflow to approve, restrict, or deprecate discovered routes
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="rounded-2xl border p-3">
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <div className="font-medium">GET /internal/debug/info</div>
                                                <div className="text-sm text-muted-foreground">
                                                    Observed 200 OK • unauthenticated
                                                </div>
                                            </div>
                                            <Badge variant="destructive">Discovered</Badge>
                                        </div>
                                        <Separator className="my-3" />
                                        <div className="grid gap-2">
                                            <Button className="rounded-2xl">Restrict (Auth Required)</Button>
                                            <Button variant="outline" className="rounded-2xl">
                                                Approve to baseline
                                            </Button>
                                            <Button variant="outline" className="rounded-2xl">
                                                Open ticket
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="text-sm text-muted-foreground">
                                        Tip: connect this to your gateway (Envoy/NGINX) or WAF to push
                                        allow/deny policies.
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="rules" className="mt-4">
                        <div className="grid gap-4 lg:grid-cols-3">
                            <Card className="rounded-2xl shadow-sm lg:col-span-2">
                                <CardHeader>
                                    <CardTitle>Detection Rules</CardTitle>
                                    <CardDescription>
                                        These are evaluated by detection workers (e.g., Python) using Redis sliding
                                        windows + ClickHouse lookups
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    {[
                                        {
                                            name: "Credential Stuffing — /login",
                                            desc:
                                                "Trigger when an IP exceeds 300 login attempts per minute OR 401 rate > 80%",
                                            sev: "Critical",
                                            enabled: true,
                                        },
                                        {
                                            name: "Injection Patterns — query/body",
                                            desc:
                                                "Detect SQLi, cmd injection, path traversal tokens, and suspicious encodings",
                                            sev: "High",
                                            enabled: true,
                                        },
                                        {
                                            name: "Enumeration — high unique IDs",
                                            desc:
                                                "User/API key requests > 2,000 unique resource IDs within 10 minutes",
                                            sev: "High",
                                            enabled: true,
                                        },
                                        {
                                            name: "Shadow API — not in baseline",
                                            desc:
                                                "Observed normalized route not present in uploaded OpenAPI spec",
                                            sev: "High",
                                            enabled: true,
                                        },
                                        {
                                            name: "Latency regression — p95",
                                            desc:
                                                "Endpoint p95 latency increases > 2x compared to last 24h baseline",
                                            sev: "Medium",
                                            enabled: false,
                                        },
                                    ].map((r) => (
                                        <div key={r.name} className="rounded-2xl border p-3">
                                            <div className="flex items-start justify-between gap-3">
                                                <div>
                                                    <div className="flex items-center gap-2">
                                                        <div className="font-medium">{r.name}</div>
                                                        <SevBadge sev={r.sev} />
                                                        {r.enabled ? (
                                                            <Badge variant="secondary">Enabled</Badge>
                                                        ) : (
                                                            <Badge variant="outline">Disabled</Badge>
                                                        )}
                                                    </div>
                                                    <div className="mt-1 text-sm text-muted-foreground">
                                                        {r.desc}
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <Button variant="outline" className="rounded-2xl">
                                                        Edit
                                                    </Button>
                                                    <Button className="rounded-2xl">Run Test</Button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </CardContent>
                            </Card>

                            <Card className="rounded-2xl shadow-sm">
                                <CardHeader>
                                    <CardTitle>Rule Builder</CardTitle>
                                    <CardDescription>Create a new rule from common templates</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="rounded-2xl border p-3">
                                        <div className="font-medium">Template</div>
                                        <Select defaultValue="rate">
                                            <SelectTrigger className="mt-2 rounded-2xl">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="rate">Rate limit / burst</SelectItem>
                                                <SelectItem value="errors">Error spike</SelectItem>
                                                <SelectItem value="shadow">Shadow endpoint</SelectItem>
                                                <SelectItem value="injection">Injection pattern</SelectItem>
                                                <SelectItem value="anomaly">Anomaly score</SelectItem>
                                            </SelectContent>
                                        </Select>

                                        <div className="mt-3 grid gap-2">
                                            <Input
                                                className="rounded-2xl"
                                                placeholder="Endpoint (e.g., POST /v1/auth/login)"
                                            />
                                            <Input
                                                className="rounded-2xl"
                                                placeholder="Threshold (e.g., 300 req/min)"
                                            />
                                            <Select defaultValue="High">
                                                <SelectTrigger className="rounded-2xl">
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="Critical">Critical</SelectItem>
                                                    <SelectItem value="High">High</SelectItem>
                                                    <SelectItem value="Medium">Medium</SelectItem>
                                                    <SelectItem value="Low">Low</SelectItem>
                                                </SelectContent>
                                            </Select>
                                            <Button className="rounded-2xl">Save Rule</Button>
                                        </div>
                                    </div>

                                    <div className="text-sm text-muted-foreground">
                                        Future: compile these rules to a DSL and run them in a streaming engine
                                        (Flink/Spark/Kafka Streams).
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>

                    <TabsContent value="investigate" className="mt-4">
                        <div className="grid gap-4 lg:grid-cols-3">
                            <Card className="rounded-2xl shadow-sm lg:col-span-2">
                                <CardHeader>
                                    <CardTitle>Investigation Workspace</CardTitle>
                                    <CardDescription>
                                        Pivot by IP, API key, userId, or endpoint and pull event samples from ClickHouse
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="grid gap-2 md:grid-cols-3">
                                        <Input className="rounded-2xl" placeholder="IP (e.g., 203.0.113.10)" />
                                        <Input className="rounded-2xl" placeholder="API key (e.g., key_abc)" />
                                        <Input className="rounded-2xl" placeholder="User (e.g., user_123)" />
                                    </div>
                                    <div className="grid gap-2 md:grid-cols-2">
                                        <Input className="rounded-2xl" placeholder="Endpoint (normalized)" />
                                        <Input className="rounded-2xl" placeholder="Time range (last 1h)" />
                                    </div>
                                    <div className="flex gap-2">
                                        <Button className="rounded-2xl">Run Query</Button>
                                        <Button variant="outline" className="rounded-2xl">
                                            Save as View
                                        </Button>
                                    </div>

                                    <Separator />

                                    <div className="rounded-2xl border p-3">
                                        <div className="flex items-center justify-between">
                                            <div className="font-medium">Sample Results</div>
                                            <Badge variant="outline">mock</Badge>
                                        </div>
                                        <div className="mt-2 space-y-2 text-sm">
                                            <div className="rounded-xl border p-2 font-mono text-xs">
                                                10:41:11Z • 203.0.113.10 • POST /v1/auth/login • 401 • ua=python-requests
                                            </div>
                                            <div className="rounded-xl border p-2 font-mono text-xs">
                                                10:41:11Z • 203.0.113.10 • POST /v1/auth/login • 401 • ua=python-requests
                                            </div>
                                            <div className="rounded-xl border p-2 font-mono text-xs">
                                                10:41:12Z • 203.0.113.10 • POST /v1/auth/login • 401 • ua=python-requests
                                            </div>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="rounded-2xl shadow-sm">
                                <CardHeader>
                                    <CardTitle>Response Playbooks</CardTitle>
                                    <CardDescription>One-click actions for common incidents</CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <Button className="w-full rounded-2xl">Block IP via Gateway/WAF</Button>
                                    <Button variant="outline" className="w-full rounded-2xl">
                                        Require step-up auth
                                    </Button>
                                    <Button variant="outline" className="w-full rounded-2xl">
                                        Rotate API key
                                    </Button>
                                    <Button variant="outline" className="w-full rounded-2xl">
                                        Send to Splunk (HEC)
                                    </Button>
                                    <Button variant="outline" className="w-full rounded-2xl">
                                        Create Jira Ticket
                                    </Button>
                                    <div className="text-xs text-muted-foreground">
                                        These map to integrations in Settings → Integrations.
                                    </div>
                                </CardContent>
                            </Card>
                        </div>
                    </TabsContent>
                </Tabs>

                <div className="pb-10 text-xs text-muted-foreground">
                    Mock console only. Next steps: wire to real APIs (control-plane in Postgres, telemetry in
                    ClickHouse), and stream detections from Kafka workers.
                </div>
            </div>
        </div>
    );
}