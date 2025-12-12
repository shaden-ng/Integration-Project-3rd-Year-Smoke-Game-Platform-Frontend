import type {Game} from "../model/Game.ts";
import {getAllGames, getGameById} from "../services/gameServices.ts";
import {useQuery, useSuspenseQuery} from "@tanstack/react-query";

export function useGetAllGames() {
    const {data: games} = useSuspenseQuery<Game[]>({
        queryKey: ["games"],
        queryFn: getAllGames
    })

    return {
        games: games,
    };
}

export function useGetGame(gameId: string | undefined) {
    const { isLoading, isError, data: game } = useQuery({
        queryKey: ['games', gameId],
        queryFn: () => getGameById(gameId!),
        enabled: !!gameId,
    });

    return {
        isLoading,
        isError,
        game,
    };
}