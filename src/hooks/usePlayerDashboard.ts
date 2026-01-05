import { useQuery } from "@tanstack/react-query";
import * as dashboardService from "../services/playerDashboardService";
import { useSecurity } from "./useSecurity";

export function useMyDashboard() {
    const { loggedInUser } = useSecurity();

    return useQuery({
        queryKey: ["dashboard", "me", loggedInUser?.id],
        queryFn: dashboardService.getMyDashboard,
        enabled: !!loggedInUser,
    });
}

export function usePlayerDashboard(playerId: string | undefined) {
    return useQuery({
        queryKey: ["dashboard", playerId],
        queryFn: () => dashboardService.getPlayerDashboard(playerId!),
        enabled: !!playerId,
    });
}
