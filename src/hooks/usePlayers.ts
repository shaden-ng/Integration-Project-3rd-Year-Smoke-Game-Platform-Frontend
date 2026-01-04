import {useQuery, useSuspenseQuery} from "@tanstack/react-query";
import {getPlayerFromUser} from "../services/playerService.ts";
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

// export function useGetGame(gameId: string | undefined) {
//     const { isLoading, isError, data: game } = useQuery({
//         queryKey: ['games', gameId],
//         queryFn: () => getGameById(gameId!),
//         enabled: !!gameId,
//     });
//
//     return {
//         isLoading,
//         isError,
//         game,
//     };
// }