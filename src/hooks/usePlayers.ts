import {useSuspenseQuery} from "@tanstack/react-query";
import {getPlayerFromUser, getPlayersExcept} from "../services/playerService.ts";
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