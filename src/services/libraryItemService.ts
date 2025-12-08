import axios from "axios";
import type { LibraryItem } from "../model/LibraryItem";

//TODO moet later een echte user worden (ik gebruik een zelf gemaakte admin user maar voor demo purposes even deze hardcoded)
//@ts-ignore
export async function getPlayerLibrary(playerId: string) {
    const { data } = await axios.get<LibraryItem[]>(`/api/players/33333333-3333-3333-3333-333333333333/library/with-games`);
    return data;
}
//@ts-ignore
export async function toggleFavourite(playerId: string | undefined, itemId: string) {
    const { data } = await axios.put<LibraryItem>(
        `/api/players/33333333-3333-3333-3333-333333333333/library/${itemId}/favourite`,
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