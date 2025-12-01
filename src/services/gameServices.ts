import axios from "axios";
import type {Game} from "../model/Game.ts";

export async function getAllGames() {
    const {data: games} = await axios.get<Game[]>(`/api/games`);
    return games;
}

// export async function startGame(game: Game) {
//     const {data: games} = await axios.get<Game[]>(`/ttt`);
//     return games;
// }

