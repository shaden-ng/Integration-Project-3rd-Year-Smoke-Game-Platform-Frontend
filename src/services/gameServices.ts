import axios from "axios";
import type {Game} from "../model/Game.ts";

export async function getAllGames() {
    const {data: games} = await axios.get<Game[]>(`/api/games`);
    return games;
}

