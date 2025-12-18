import type {Basket} from "../model/Basket.ts";
import axios from "axios";

export async function getBasket(playerId: string): Promise<Basket> {
    const {data: basket} = await axios.get<Basket>(`/api/players/${playerId}/basket`);
    return basket;
}