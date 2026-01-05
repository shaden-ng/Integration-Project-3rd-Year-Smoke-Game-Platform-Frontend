import axios from "axios";
import type {User} from "../model/User.ts";

export async function getFriendsOfPlayer() {
    const { data } = await axios.get<User[]>(`/api/friends`);
    return data;
}