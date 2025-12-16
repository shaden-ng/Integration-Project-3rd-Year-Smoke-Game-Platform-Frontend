import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import * as lobbyService from '../services/lobbyService';
import {getLobbyDetails} from "../services/lobbyService";

export function useAvailableLobbies(gameId?: string) {
    return useQuery({
        queryKey: ['lobbies', 'available', gameId],
        queryFn: () => lobbyService.getAvailableLobbies(gameId),
        refetchInterval: 5000,
        staleTime: 5000,
        refetchOnMount: 'always',
    });
}

export function usePlayerLobbies(playerId: string | undefined) {
    return useQuery({
        queryKey: ['lobbies', 'player', playerId],
        queryFn: () => lobbyService.getPlayerLobbies(playerId!),
        enabled: !!playerId,
        refetchInterval: (query) => {
            const error = query.state.error as any;
            if (error?.response?.status === 500) {
                return false;
            }
            return 5000;
        },
        staleTime: 5000,
        refetchOnMount: 'always',
        retry: (failureCount, error: any) => {
            if (error?.response?.status === 500) {
                return false;
            }
            return failureCount < 3;
        },
    });
}

export function useLobbyDetails(lobbyId: string, enabled = true) {
    const { isLoading, isError, data: lobby } = useQuery({
        queryKey: ['lobbies', lobbyId],
        queryFn: () => getLobbyDetails(lobbyId),
        enabled: enabled && !!lobbyId,
        refetchInterval: (query) => {
            const data = query.state.data as any;
            const error = query.state.error as any;

            if (error?.response?.status === 500 || error?.response?.status === 404) {
                return false;
            }

            if (data?.state === 'FINISHED') {
                return false;
            }

            return 3000;
        },
        retry: (failureCount, error: any) => {
            if (error?.response?.status === 500 || error?.response?.status === 404) {
                return false;
            }
            return failureCount < 3;
        },

    });

    return {
        isLoading,
        isError,
        lobby,
    };
}

export function useCreateLobby() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ playerId, gameId }: { playerId: string; gameId: string }) =>
            lobbyService.createLobby(playerId, gameId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['lobbies'] });
        },
    });
}

export function useJoinLobby() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ playerId, lobbyId }: { playerId: string; lobbyId: string }) => lobbyService.joinLobby(playerId ,lobbyId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['lobbies'] });
        },
    });
}

export function useLeaveLobby() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ playerId, lobbyId }: { playerId: string; lobbyId: string }) => lobbyService.leaveLobby(playerId ,lobbyId),
        onSuccess: async (_, variables) => {

            await queryClient.invalidateQueries({ queryKey: ['lobbies'] });

            await queryClient.invalidateQueries({
                queryKey: ['lobbies', 'player', variables.playerId, 'active']
            });
        },
    });
}

export function useAbandonMatch() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ playerId, lobbyId }: { playerId: string; lobbyId: string }) =>
            lobbyService.abandonMatch(playerId, lobbyId),
        onSuccess: async (_, variables) => {
            await queryClient.invalidateQueries({ queryKey: ['lobbies'] });

            queryClient.removeQueries({
                queryKey: ['lobbies', 'player', variables.playerId, 'active']
            });

            await queryClient.invalidateQueries({ queryKey: ['matches'] });
        },
    });
}

export function useToggleReady() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ playerId, lobbyId, ready }: { playerId: string; lobbyId: string; ready: boolean }) =>
            lobbyService.setPlayerReady(playerId, lobbyId, ready),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['lobbies'] });
        },
    });
}

export function useStartGame() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({ playerId, lobbyId }: { playerId: string; lobbyId: string }) =>
            lobbyService.startGame(playerId, lobbyId),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: ['lobbies'] });
        },
    });
}

export function useLobbyMatch(lobbyId: string) {
    return useQuery({
        queryKey: ['lobbies', lobbyId, 'matches'],
        queryFn: () => lobbyService.getLobbyMatch(lobbyId),
        enabled: !!lobbyId,

        refetchInterval: (query) => {
            const data = query.state.data;
            const error = query.state.error as any;

            if (error?.response?.status === 404) {
                return false;
            }

            if (data?.status === 'FINISHED') {
                return false;
            }

            if (data?.status === 'IN_PROGRESS') {
                return 3000;
            }

            return false;
        },

        retry: (failureCount, error: any) => {
            return error?.response?.status === 404 && failureCount < 4;

        },
        retryDelay: 2000,
    });
}

export function usePlayerInProgressLobby(playerId: string | undefined) {
    return useQuery({
        queryKey: ['lobbies', 'player', playerId, 'active'],
        queryFn: async () => {
            try {
                return await lobbyService.getPlayerInProgressLobby(playerId!);
            } catch (error: any) {// stop polling if 404
                if (error?.response?.status === 404) {
                    return null;
                }
                throw error;
            }
        },
        enabled: !!playerId,
        refetchInterval: (query) => {
            const data = query.state.data;

            return data ? 5000 : false;
        },
        staleTime: 0,
        gcTime: 0,
        refetchOnMount: 'always',
        retry: false,
    });
}