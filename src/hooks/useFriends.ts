import {useMutation, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";
import {addFriend, getFriendsOfPlayer} from "../services/friendService.ts";
import type {User} from "../model/User.ts";

export function useFriendsOfPlayer() {
    const {data: friends} = useSuspenseQuery<User[]>({
        queryKey: ["friends"],
        queryFn: getFriendsOfPlayer,
    })

    return {
        friends: friends,
    };
}

export function useAddFriend() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (playerId: string) => {
                return addFriend(playerId)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['friends']}),
        })

    return {
        isPending,
        isError,
        newFriend: mutate,
    }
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