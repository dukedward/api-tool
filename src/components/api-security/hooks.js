import { useQuery } from "@tanstack/react-query";
import { apiGet } from "./api";

export function useAlerts(tenant) {
    return useQuery({
        queryKey: ["alerts", tenant],
        queryFn: async () => {
            const r = await apiGet < { data } > (`/api/alerts?tenant=${encodeURIComponent(tenant)}`);
            return r.data;
        },
        refetchInterval: 10_000,
    });
}

export function useInventory(tenant) {
    return useQuery({
        queryKey: ["inventory", tenant],
        queryFn: async () => {
            const r = await apiGet < { data } > (
                `/api/inventory?tenant=${encodeURIComponent(tenant)}`
            );
            return r.data;
        },
        refetchInterval: 30_000,
    });
}

export function useRules(tenant) {
    return useQuery({
        queryKey: ["rules", tenant],
        queryFn: async () => {
            const r = await apiGet < { data } > (`/api/rules?tenant=${encodeURIComponent(tenant)}`);
            return r.data;
        },
        refetchInterval: 30_000,
    });
}

export function useTraffic(tenant, env) {
    return useQuery({
        queryKey: ["metrics", "traffic", tenant, env],
        queryFn: async () => {
            const r = await apiGet < { data } > (
                `/api/metrics/traffic?tenant=${encodeURIComponent(tenant)}&env=${encodeURIComponent(env)}`
            );
            return r.data;
        },
        refetchInterval: 5_000,
    });
}

export function useTopEndpoints(tenant, env) {
    return useQuery({
        queryKey: ["metrics", "top-endpoints", tenant, env],
        queryFn: async () => {
            const r = await apiGet < { data } > (
                `/api/metrics/top-endpoints?tenant=${encodeURIComponent(tenant)}&env=${encodeURIComponent(env)}`
            );
            return r.data;
        },
        refetchInterval: 10_000,
    });
}