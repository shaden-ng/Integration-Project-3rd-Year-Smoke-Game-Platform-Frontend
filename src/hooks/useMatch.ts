import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as matchService from '../services/matchService';

export function useMatch(matchId?: string) {
    return useQuery({
        queryKey: ['match', matchId],
        queryFn: () => matchService.getMatch(matchId!),
        enabled: !!matchId,
        refetchInterval: 2000,
    });
}

export function useFinishMatch() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (matchId: string) => matchService.finishMatch(matchId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['matches'] });
            await queryClient.invalidateQueries({ queryKey: ['lobbies'] });
        },
    });
}

export function useCancelMatch() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: (matchId: string) => matchService.cancelMatch(matchId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['matches'] });
            await queryClient.invalidateQueries({ queryKey: ['lobbies'] });
        },
    });
}