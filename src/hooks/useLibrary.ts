import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import * as libraryService from "../services/libraryItemService.ts";
import { useSecurity } from "./useSecurity";

export function usePlayerLibrary() {
    const { loggedInUser } = useSecurity();
    const playerId = loggedInUser?.id;

    return useQuery({
        queryKey: ["library", playerId],
        queryFn: () => libraryService.getPlayerLibrary(playerId!),
        enabled: !!playerId,
    });
}

export function useToggleFavourite() {
    const queryClient = useQueryClient();
    const { loggedInUser } = useSecurity();
    const playerId = loggedInUser?.id;

    return useMutation({
        mutationFn: (itemId: string) =>
            libraryService.toggleFavourite(playerId!, itemId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["library", playerId] });
        },
    });
}

export function useAddPlayTime() {
    const queryClient = useQueryClient();
    const { loggedInUser } = useSecurity();
    const playerId = loggedInUser?.id;

    return useMutation({
        mutationFn: ({ itemId, time }: { itemId: string; time: number }) =>
            libraryService.addPlayTime(playerId!, itemId, time),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ["library", playerId] });
        },
    });
}