import axios from "axios";

export async function getFriendsOfPlayer(): Promise<string[]> {
    const { data } = await axios.get<string[]>(`/api/friends`);
    return data;
}