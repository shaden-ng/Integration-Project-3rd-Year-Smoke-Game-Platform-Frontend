import {useMutation, useQuery, useQueryClient} from "@tanstack/react-query";
import {getBasket, removeBasketItem} from "../services/basketService.ts";
import type {Basket} from "../model/Basket.ts";

export function useGetBasket(playerId: string | undefined) {
    const queryClient = useQueryClient();

    const { isLoading, isError, data: basket } = useQuery<Basket>({
        queryKey: ['basket', playerId],
        queryFn: () => getBasket(playerId!),
        enabled: !!playerId
    });

    const removeGameMutation = useMutation({
        mutationFn: (gameId: string) => removeBasketItem(playerId!, gameId),
        onSuccess: () => {
            if (playerId) {
                queryClient.invalidateQueries({
                    queryKey: ['basket', playerId]
                });
            }
        }
    });

    return {
        isLoading,
        isError,
        basket,
        removeGame: removeGameMutation.mutate
    };
}