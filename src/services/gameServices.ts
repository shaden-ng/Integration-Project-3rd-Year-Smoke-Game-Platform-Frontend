import axios from "axios";
import type {Game} from "../model/Game.ts";

export async function getAllGames() {
    const {data: games} = await axios.get<Game[]>(`/api/games`);
    return games;
}
export async function getGame(id: string) {
    const {data: game} = await axios.get<Game>(`/api/games/${id}`);
    return game;
}

export async function getGameById(id: string): Promise<Game> {
    const { data } = await axios.get<Game>(`/api/games/${id}`);
    return data;
}

// export async function startGame(game: Game) {
//     const {data: games} = await axios.get<Game[]>(`/ttt`);
//     return games;
// }

