import {useQuery, useSuspenseQuery} from "@tanstack/react-query";
import {getPlayerById, getPlayerFromUser, getPlayersExcept} from "../services/playerService.ts";
import type {User} from "../model/User.ts";

export function usePlayerFromUser() {
    const {data: user} = useSuspenseQuery<User>({
        queryKey: ["user"],
        queryFn: getPlayerFromUser,
    })

    return {
        user: user,
    };
}

export function usePlayersExcept(userId: string) {
    const { data: users } = useSuspenseQuery({
        queryKey: ['users', userId],
        queryFn: () => getPlayersExcept(userId!),
    });

    return {
        allPlayers: users,
    };
}

export function usePlayer(playerId: string) {
    const {isLoading, isError, data: player} = useQuery({
        queryKey: ['user', playerId],
        queryFn: () => getPlayerById(playerId),
        enabled: !! playerId
    })

    return {
        isLoading,
        isError,
        player,
    }
}

