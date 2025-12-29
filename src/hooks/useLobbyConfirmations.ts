import { useState } from 'react';
import type { Lobby } from '../model/Lobby';

type ConfirmationType = 'leave' | 'create' | 'join' | 'abandon-match';

interface ConfirmationState {
    type: ConfirmationType | null;
    targetLobbyId?: string;
    targetGameId?: string;
}
//TODO find a library/component to use confirmations, so I dont reinvent the wheel
export function useLobbyConfirmations(
    currentLobby: Lobby | undefined | null,
    currentMatch: Lobby | undefined | null
) {
    const [confirmation, setConfirmation] = useState<ConfirmationState>({ type: null });

    const requestConfirmation = (
        type: ConfirmationType,
        targetLobbyId?: string,
        targetGameId?: string
    ) => {
        setConfirmation({ type, targetLobbyId, targetGameId });
    };

    const clearConfirmation = () => {
        setConfirmation({ type: null });
    };

    const getConfirmationProps = () => {
        const { type } = confirmation;

        if (!type) return null;

        switch (type) {
            case 'leave':
                return {
                    title: 'Leave Lobby?',
                    message: 'Are you sure you want to leave this lobby?',
                    warningMessage: currentLobby
                        ? `You will be removed from the current lobby.`
                        : undefined,
                    confirmText: 'Leave Lobby',
                    confirmColor: 'warning' as const,
                };

            case 'create':
                return {
                    title: 'Create New Lobby?',
                    message: currentMatch
                        ? 'You have a game in progress!'
                        : 'You are currently in another lobby.',
                    warningMessage: currentMatch
                        ? 'Creating a new lobby will abandon your current match. This action cannot be undone.'
                        : currentLobby
                        ? `You will automatically leave your current lobby to create a new one.`
                        : undefined,
                    confirmText: 'Proceed',
                    confirmColor: currentMatch ? 'error' as const : 'primary' as const,
                };

            case 'join':
                return {
                    title: 'Join Lobby?',
                    message: currentMatch
                        ? 'You have a game in progress!'
                        : 'You are currently in another lobby.',
                    warningMessage: currentMatch
                        ? 'Joining a new lobby will abandon your current match. This action cannot be undone.'
                        : currentLobby
                        ? `You will automatically leave your current lobby to join this one.`
                        : undefined,
                    confirmText: 'Join Lobby',
                    confirmColor: currentMatch ? 'error' as const : 'primary' as const,
                };

            case 'abandon-match':
                return {
                    title: 'Leave Active Match?',
                    message: 'You have a game in progress!',
                    warningMessage: 'Leaving will cancel the match for all players. This action cannot be undone.',
                    confirmText: 'Leave Match',
                    confirmColor: 'error' as const,
                };

            default:
                return null;
        }
    };

    return {
        confirmation,
        requestConfirmation,
        clearConfirmation,
        getConfirmationProps,
        needsConfirmation: (action: ConfirmationType) => {
            switch (action) {
                case 'leave':
                    return !!currentLobby || !!currentMatch;
                case 'create':
                case 'join':
                    return !!currentLobby || !!currentMatch;
                case 'abandon-match':
                    return !!currentMatch;
                default:
                    return false;
            }
        },
    };
}