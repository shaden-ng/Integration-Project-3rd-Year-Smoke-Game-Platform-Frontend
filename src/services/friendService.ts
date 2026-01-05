import axios from "axios";
import type {User} from "../model/User.ts";

export async function getFriendsOfPlayer() {
    const { data } = await axios.get<User[]>(`/api/friends`);
    return data;
}

export async function addFriend(playerId: string) {
    const { data } = await axios.post<void>(`/api/friends/${playerId}`);
    return data;
}