import type {Game} from "./Game.ts";

export type Basket = {
    id: string;
    playerId: string;
    games: Game[];
}