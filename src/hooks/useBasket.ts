import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {addBasketItem, getBasket, removeBasketItem} from "../services/basketService.ts";
import type {Basket} from "../model/Basket.ts";

export function useGetBasket(playerId: string | undefined) {
    const { isLoading, isError, data: basket } = useQuery<Basket>({
        queryKey: ['basket', playerId],
        queryFn: () => getBasket(playerId!),
        enabled: !!playerId
    });
    return {
        basket,
        isLoading,
        isError
    };
}

export function useRemoveGame(playerId: string | undefined) {
    const queryClient = useQueryClient();

    const removeGameMutation = useMutation({
        mutationFn: (gameId: string) => removeBasketItem(playerId!, gameId),
        onSuccess: () => {
            if (playerId) {
                queryClient.invalidateQueries({ queryKey: ['basket', playerId] });
            }
        }
    });

    return {
        removeGame: removeGameMutation.mutate,
        isRemoving: removeGameMutation.isPending,
        removeError: removeGameMutation.error
    }

}

export function useAddGame(playerId: string | undefined) {
    const queryClient = useQueryClient();

    const addGameMutation = useMutation({
        mutationFn: (gameId: string) => addBasketItem(playerId!, gameId),
        onSuccess: () => {
            if (playerId) {
                queryClient.invalidateQueries({ queryKey: ['basket', playerId] });
            }
        }
    });
    return {
        addGame: addGameMutation.mutate,
        isAdding: addGameMutation.isPending,
        addError: addGameMutation.isError
    };
}

