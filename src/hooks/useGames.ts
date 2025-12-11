import type {Game} from "../model/Game.ts";
import {getAllGames, getGame} from "../services/gameServices.ts";
import {useSuspenseQuery} from "@tanstack/react-query";

export function useGetAllGames() {
    const {data: games} = useSuspenseQuery<Game[]>({
        queryKey: ["games"],
        queryFn: getAllGames
    })

    return {
        games: games,
    };
}
export function useGetGame(id: string) {
    const {data: game} = useSuspenseQuery<Game>({
        queryKey: ["game", id],
        queryFn: () => getGame(id)
    })
    return {
        game: game
    }
}
