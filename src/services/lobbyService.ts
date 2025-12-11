// src/services/lobbyService.ts
import axios from 'axios';
import type { Lobby } from '../model/Lobby';

export async function getAvailableLobbies(gameId?: string): Promise<Lobby[]> {
    const params = gameId ? { gameId } : {};
    const { data } = await axios.get<Lobby[]>('/api/lobbies/available', { params });
    return data;
}

export async function getLobbyDetails(lobbyId: string): Promise<Lobby> {
    const { data } = await axios.get<Lobby>(`/api/lobbies/${lobbyId}`);
    return data;
}

//TODO for Sky, in the backend we might not need X-player anymore
export async function createLobby(playerId: string, gameId: string): Promise<Lobby> {
    const { data } = await axios.post<Lobby>('/api/lobbies',
        { gameId },
        {
            headers: {
                'X-Player-Id': playerId
            }
        }
    );
    return data;
}

export async function joinLobby(lobbyId: string): Promise<Lobby> {
    const { data } = await axios.post<Lobby>(`/api/lobbies/${lobbyId}/join`, {});
    return data;
}

export async function leaveLobby(lobbyId: string): Promise<void> {
    await axios.post(`/api/lobbies/${lobbyId}/leave`, {});
}

export async function setPlayerReady(playerId: string,lobbyId: string): Promise<void> {
    await axios.post<Lobby>(`/api/lobbies/${lobbyId}/ready`, {lobbyId},
    {
        headers: {
            'X-Player-Id': playerId
        }
    }
    );
}



