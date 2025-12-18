import {useQuery} from "@tanstack/react-query";
import {getBasket} from "../services/basketService.ts";
import type {Basket} from "../model/Basket.ts";

export function useGetBasket(playerId: string | undefined) {
    const {isLoading, isError, data: basket} = useQuery<Basket>({
        queryKey: ['basket', playerId],
        queryFn: () => getBasket(playerId!),
        enabled: !!playerId
    });
    return {
        isLoading,
        isError,
        basket
    };
}