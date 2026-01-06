import axios from "axios";
import type {User} from "../model/User.ts";

export async function getPlayerFromUser() {
    const { data: user } = await axios.get<User>(`/api/players/me`);
    return user;
}

export async function getPlayersExcept(userId: string) {
    const { data: users } = await axios.get<User[]>(`/api/players/except/${userId}`);
    return users;
}

export async function getPlayerById(playerId: string) {
    const { data: user } = await axios.get<User>(`/api/players/${playerId}`);
    return user;
}