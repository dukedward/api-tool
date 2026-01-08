export const severityOrder = {
    Critical: 4,
    High: 3,
    Medium: 2,
    Low: 1,
    Info: 0,
};

export const mockTrafficSeries = [
    { t: "10:00", rpm: 4200, err: 1.1, p95: 220 },
    { t: "10:05", rpm: 4600, err: 1.4, p95: 240 },
    { t: "10:10", rpm: 5100, err: 1.2, p95: 230 },
    { t: "10:15", rpm: 5900, err: 2.5, p95: 310 },
    { t: "10:20", rpm: 6200, err: 2.1, p95: 295 },
    { t: "10:25", rpm: 5800, err: 1.7, p95: 260 },
    { t: "10:30", rpm: 6100, err: 2.9, p95: 335 },
    { t: "10:35", rpm: 6800, err: 3.6, p95: 410 },
    { t: "10:40", rpm: 6400, err: 2.4, p95: 300 },
    { t: "10:45", rpm: 6000, err: 1.8, p95: 270 },
];

export const mockTopEndpoints = [
    { endpoint: "POST /v1/auth/login", rpm: 980, p95: 420, err: 6.2 },
    { endpoint: "GET /v1/users/:id", rpm: 820, p95: 180, err: 0.9 },
    { endpoint: "GET /v1/orders", rpm: 760, p95: 240, err: 1.3 },
    { endpoint: "POST /v1/payments/charge", rpm: 310, p95: 520, err: 2.1 },
    { endpoint: "GET /v1/search", rpm: 290, p95: 260, err: 3.7 },
];

export const mockAlerts = [
    {
        id: "alrt_001",
        ts: "2025-12-11 10:41:12",
        severity: "Critical",
        type: "Credential Stuffing",
        endpoint: "POST /v1/auth/login",
        actor: "IP 203.0.113.10",
        evidence: "1,240 attempts / 60s • 93% 401",
        status: "Open",
        recommendation:
            "Enable CAPTCHA/MFA step-up • Block IP /24 • Tighten rate limits",
    },
    {
        id: "alrt_002",
        ts: "2025-12-11 10:36:03",
        severity: "High",
        type: "Injection Attempt",
        endpoint: "GET /v1/search?q=...",
        actor: "IP 198.51.100.22",
        evidence: "Pattern: ' OR 1=1 --",
        status: "Open",
        recommendation:
            "WAF rule • Validate/parameterize queries • Monitor similar IPs",
    },
    {
        id: "alrt_003",
        ts: "2025-12-11 10:22:45",
        severity: "High",
        type: "Shadow API Discovered",
        endpoint: "GET /internal/debug/info",
        actor: "Unknown (Unauthenticated)",
        evidence: "Not in OpenAPI baseline • 200 OK observed",
        status: "Investigate",
        recommendation:
            "Restrict exposure • Require auth • Remove debug route in prod",
    },
    {
        id: "alrt_004",
        ts: "2025-12-11 10:19:10",
        severity: "Medium",
        type: "Data Exfil Pattern",
        endpoint: "GET /v1/users/:id",
        actor: "user_123 (apiKey key_abc)",
        evidence: "11,200 unique IDs / 10m",
        status: "Open",
        recommendation:
            "Add authorization checks • Limit enumeration • Add anomaly threshold",
    },
    {
        id: "alrt_005",
        ts: "2025-12-11 10:05:27",
        severity: "Low",
        type: "Error Spike",
        endpoint: "POST /v1/payments/charge",
        actor: "Service payment-worker",
        evidence: "5xx rate 4.8% (p95 900ms)",
        status: "Resolved",
        recommendation:
            "Inspect dependency latency • Add circuit breaker • Alert on p95",
    },
];

export const mockInventory = [
    {
        id: "inv_001",
        method: "GET",
        route: "/v1/users/{id}",
        class: "Known",
        auth: "Required",
        sensitivity: "PII",
        owner: "identity-api",
        lastSeen: "10:45",
    },
    {
        id: "inv_002",
        method: "POST",
        route: "/v1/auth/login",
        class: "Known",
        auth: "Anonymous",
        sensitivity: "Auth",
        owner: "identity-api",
        lastSeen: "10:45",
    },
    {
        id: "inv_003",
        method: "GET",
        route: "/internal/debug/info",
        class: "Discovered",
        auth: "None",
        sensitivity: "Internal",
        owner: "unknown",
        lastSeen: "10:36",
    },
    {
        id: "inv_004",
        method: "POST",
        route: "/v1/payments/charge",
        class: "Known",
        auth: "Required",
        sensitivity: "Financial",
        owner: "payments",
        lastSeen: "10:44",
    },
    {
        id: "inv_005",
        method: "GET",
        route: "/v1/search",
        class: "Known",
        auth: "Required",
        sensitivity: "Low",
        owner: "catalog",
        lastSeen: "10:43",
    },
];