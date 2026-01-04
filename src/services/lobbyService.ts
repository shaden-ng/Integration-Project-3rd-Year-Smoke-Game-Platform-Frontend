import axios from 'axios';
import type { Lobby } from '../model/Lobby';
import type {Match} from "../model/Match.ts";
import { PlayerType } from '../model/LobbyPlayer';

export async function getAvailableLobbies(gameId?: string): Promise<Lobby[]> {
    const params = gameId ? { gameId } : {};
    const { data } = await axios.get<Lobby[]>('/api/lobbies/available', { params });
    return data;
}

export async function getPlayerLobbies(playerId: string): Promise<Lobby[]> {
    const { data } = await axios.get<Lobby[]>('/api/lobbies/player', {
        headers: {
            'X-Player-Id': playerId
        }
    });
    return data;
}

export async function getLobbyDetails(lobbyId: string): Promise<Lobby> {
    const { data } = await axios.get<Lobby>(`/api/lobbies/${lobbyId}`);
    return data;
}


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

export async function joinLobby(playerId: string, lobbyId: string): Promise<Lobby> {
    const { data } = await axios.post<Lobby>(`/api/lobbies/${lobbyId}/join`,
        { lobbyId },
        { headers: {
                'X-Player-Id': playerId
            }
        }
    );
    return data;
}

export async function leaveLobby(playerId: string, lobbyId: string): Promise<void> {
    await axios.post(`/api/lobbies/${lobbyId}/leave`,
        { lobbyId },
        { headers: {
                'X-Player-Id': playerId
            }
        }
    );
}

export async function setPlayerReady(playerId: string, lobbyId: string, ready: boolean): Promise<Lobby> {
    const { data } = await axios.put<Lobby>(
        `/api/lobbies/${lobbyId}/ready`,
        { ready },
        {
            headers: {
                'X-Player-Id': playerId
            }
        }
    );
    return data;
}

export async function startGame(playerId: string, lobbyId: string, playerTypes: PlayerType[]): Promise<Lobby> {
    const { data } = await axios.post<Lobby>(
        `/api/lobbies/${lobbyId}/start`,
        { playerTypes: playerTypes.map(pt => pt.toString()) },
        {
            headers: {
                'X-Player-Id': playerId
            }
        }
    );
    return data;
}

export async function getLobbyMatch(lobbyId: string): Promise<Match> {
    const { data } = await axios.get<Match>(`/api/lobbies/${lobbyId}/match`);
    return data;
}

export async function getPlayerInProgressLobby(playerId: string): Promise<Lobby> {
    const { data } = await axios.get<Lobby>('/api/lobbies/player/active', {
        headers: {
            'X-Player-Id': playerId
        }
    });
    return data;
}

export async function abandonMatch(playerId: string, lobbyId: string): Promise<void> {
    await axios.post(
        `/api/lobbies/${lobbyId}/abandon`,
        { lobbyId },
        {
            headers: {
                'X-Player-Id': playerId
            }
        }
    );
}