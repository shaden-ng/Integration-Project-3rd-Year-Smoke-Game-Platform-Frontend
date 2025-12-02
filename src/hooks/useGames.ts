import type {Game} from "../model/Game.ts";
import {getAllGames} from "../services/gameServices.ts";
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
