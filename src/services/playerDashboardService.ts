import axios from "axios";
import type { PlayerDashboard } from "../model/PlayerDashboard";

export async function getMyDashboard(): Promise<PlayerDashboard> {
    const { data } = await axios.get<PlayerDashboard>("/api/players/me/dashboard");
    return data;
}

export async function getPlayerDashboard(playerId: string): Promise<PlayerDashboard> {
    const { data } = await axios.get<PlayerDashboard>(`/api/players/${playerId}/dashboard`);
    return data;
}
