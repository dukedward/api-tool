import React from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
    AlertTriangle,
    Bell,
    Activity,
    Radar,
    Zap,
    Search,
    CheckCircle2,
    XCircle,
} from "lucide-react";

export function SevBadge({ sev }) {
    const map = {
        Critical: { icon: AlertTriangle, variant: "destructive", label: "Critical" },
        High: { icon: Radar, variant: "secondary", label: "High" },
        Medium: { icon: Zap, variant: "secondary", label: "Medium" },
        Low: { icon: Activity, variant: "outline", label: "Low" },
        Info: { icon: Bell, variant: "outline", label: "Info" },
    };
    const m = map[sev] || map.Info;
    const I = m.icon;
    return (
        <Badge variant={m.variant} className="gap-1">
            <I className="h-3.5 w-3.5" />
            {m.label}
        </Badge>
    );
}

export function StatusPill({ status }) {
    const ok = status === "Resolved";
    const investigating = status === "Investigate";
    return (
        <div className="inline-flex items-center gap-1 rounded-full border px-2 py-1 text-xs">
            {ok ? (
                <CheckCircle2 className="h-3.5 w-3.5" />
            ) : investigating ? (
                <Search className="h-3.5 w-3.5" />
            ) : (
                <XCircle className="h-3.5 w-3.5" />
            )}
            <span>{status}</span>
        </div>
    );
}

export function Metric({
    title,
    value,
    sub,
    icon: Icon,
}) {
    return (
        <Card className="rounded-2xl shadow-sm">
            <CardHeader className="pb-2">
                <CardDescription className="flex items-center gap-2">
                    <Icon className="h-4 w-4" />
                    {title}
                </CardDescription>
                <CardTitle className="text-2xl">{value}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 text-sm text-muted-foreground">{sub}</CardContent>
        </Card>
    );
}