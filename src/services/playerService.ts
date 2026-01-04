import axios from "axios";
import type {User} from "../model/User.ts";

export async function getPlayerFromUser() {
    const { data: user } = await axios.get<User>(`/api/players/me`);
    return user;
}