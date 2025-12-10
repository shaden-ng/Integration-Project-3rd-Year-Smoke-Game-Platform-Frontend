import type {LobbyPlayer} from "./LobbyPlayer.ts";

export type Lobby = {
    id: string;
    gameId: string;
    state: 'WAITING' | 'READY' | 'CANCELLED' | 'IN_PROGRESS' | 'FINISHED';
    host: string;
    players: LobbyPlayer[];
    createdAt: Date;
}