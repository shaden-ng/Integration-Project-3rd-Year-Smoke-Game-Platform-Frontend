import {useMutation, useQueryClient, useSuspenseQuery} from "@tanstack/react-query";
import {acceptFriendRequest, addFriend, getFriendsOfPlayer, removeFriendRequest} from "../services/friendService.ts";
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
        newFriendRequest: mutate,
    }
}


export function useAcceptFriendRequest() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (playerId: string) => {
                return acceptFriendRequest(playerId)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['friends']}),
        })

    return {
        isPending,
        isError,
        newFriend: mutate,
    }
}

export function useRemoveFriendRequest() {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation(
        {
            mutationFn: (playerId: string) => {
                return removeFriendRequest(playerId)
            },
            onSuccess: () => queryClient.invalidateQueries({queryKey: ['friends']}),
        })

    return {
        isPending,
        isError,
        removeFriend: mutate,
    }
}