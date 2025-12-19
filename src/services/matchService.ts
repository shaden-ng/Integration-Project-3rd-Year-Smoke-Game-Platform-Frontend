import axios from 'axios';
import type { Match } from '../model/Match';

export async function getMatch(matchId: string): Promise<Match> {
    const { data } = await axios.get<Match>(`/api/matches/${matchId}`);
    return data;
}

export async function finishMatch(matchId: string): Promise<Match> {
    const { data } = await axios.post<Match>(`/api/matches/${matchId}/finish`);
    return data;
}

export async function cancelMatch(matchId: string): Promise<Match> {
    const { data } = await axios.post<Match>(`/api/matches/${matchId}/cancel`);
    return data;
}