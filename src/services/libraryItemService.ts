import axios from "axios";
import type { LibraryItem } from "../model/LibraryItem";

export async function getPlayerLibrary(playerId: string) {
    const { data } = await axios.get<LibraryItem[]>(`/api/players/${playerId}/library/with-games`);
    return data;
}

export async function toggleFavourite(playerId: string | undefined, itemId: string) {
    const { data } = await axios.put<LibraryItem>(
        `/api/players/${playerId}/library/${itemId}/favourite`,
        {}
    );
    return data;
}

export async function updateScore(playerId: string, itemId: string, score: string) {
    const { data } = await axios.put<LibraryItem>(
        `/api/players/${playerId}/library/${itemId}/score`,
        { score }
    );
    return data;
}

export async function addPlayTime(playerId: string, itemId: string, time: number) {
    const { data } = await axios.put<LibraryItem>(
        `/api/players/${playerId}/library/${itemId}/playtime`,
        { time }
    );
    return data;
}
export function addGameToLibrary(playerId: string, gameId: string) {
    return axios
        .post(`/api/players/${playerId}/library/games/${gameId}`)
        .then(res => res.data);
}