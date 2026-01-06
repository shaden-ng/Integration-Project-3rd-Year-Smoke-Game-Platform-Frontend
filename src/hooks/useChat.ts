import {useMutation, useQuery, useQueryClient} from '@tanstack/react-query';
import * as chatService from '../services/chatService';

export function useLobbyChatRoom(lobbyId: string | undefined, enabled = true) {
    return useQuery({
        queryKey: ['chat', 'lobby', lobbyId],
        queryFn: () => chatService.getLobbyChatRoom(lobbyId!),
        enabled: enabled && !!lobbyId,
        staleTime: 30000,
    });
}

export function useMatchChatRoom(lobbyId: string | undefined, enabled = true) {
    return useQuery({
        queryKey: ['chat', 'match', lobbyId],
        queryFn: () => chatService.getMatchChatRoom(lobbyId!),
        enabled: enabled && !!lobbyId,
        staleTime: 30000,
    });
}

export function useChatRoom(chatRoomId: string | undefined) {
    return useQuery({
        queryKey: ['chat', 'room', chatRoomId],
        queryFn: () => chatService.getChatRoom(chatRoomId!),
        enabled: !!chatRoomId,
    });
}

export function useChatMessages(chatRoomId: string | undefined) {
    return useQuery({
        queryKey: ['chat', 'messages', chatRoomId],
        queryFn: () => chatService.getAllMessages(chatRoomId!),
        enabled: !!chatRoomId,
        refetchInterval: 2000,
        staleTime: 1000,
    });
}

export function useSendMessage() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         chatRoomId,
                         content,
                         playerId
                     }: {
            chatRoomId: string;
            content: string;
            playerId: string;
        }) => chatService.sendMessage(chatRoomId, content, playerId),
        onSuccess: async (_, variables) => {
            await queryClient.invalidateQueries({
                queryKey: ['chat', 'messages', variables.chatRoomId]
            });
        },
    });
}

export function usePrivateChats(playerId: string | undefined) {
    return useQuery({
        queryKey: ['chat', 'private', playerId],
        queryFn: () => chatService.getPrivateChats(playerId!),
        enabled: !!playerId,
        refetchInterval: 5000,
    });
}

export function useCreatePrivateChat() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
                         playerId,
                         otherPlayerId
                     }: {
            playerId: string;
            otherPlayerId: string;
        }) => chatService.createPrivateChatRoom(playerId, otherPlayerId),
        onSuccess: async (_, variables)  => {
            await queryClient.invalidateQueries({
                queryKey: ['chat', 'private', variables.playerId]
            });
        },
    });
}

export function useGetOrCreatePrivateChat(
    currentPlayerId: string | undefined,
    otherPlayerId: string | undefined
) {
    const queryClient = useQueryClient();

    return useQuery({
        queryKey: ['chat', 'private', 'with', currentPlayerId, otherPlayerId],
        queryFn: async () => {
            if (!currentPlayerId || !otherPlayerId) {
                throw new Error('Both player IDs are required');
            }

            try {
                return await chatService.getPrivateChatWith(
                    currentPlayerId,
                    otherPlayerId
                );
            } catch (error) {

                console.log('Chat not found, creating new one...');
                const newChat = await chatService.createPrivateChatRoom(
                    currentPlayerId,
                    otherPlayerId
                );

                await queryClient.invalidateQueries({
                    queryKey: ['chat', 'private', currentPlayerId]
                });

                return newChat;
            }
        },
        enabled: !!currentPlayerId && !!otherPlayerId,
        staleTime: 30000,
        retry: false,
    });
}