import type {Basket} from "../model/Basket.ts";
import axios from "axios";

export async function getBasket(playerId: string): Promise<Basket> {
    const {data: basket} = await axios.get<Basket>(`/api/players/${playerId}/basket`);
    return basket;
}

export async function removeBasketItem(playerId: string, gameId: string): Promise<void> {
    await axios.delete(`/api/players/${playerId}/basket/${gameId}`);
}

export async function addBasketItem(playerId: string, gameId: string): Promise<void> {
    await axios.post(`/api/players/${playerId}/basket/${gameId}`);
}