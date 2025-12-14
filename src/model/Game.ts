export type Game = {
    id: string;
    name: string;
    description: string;
    url: string;
    price: number;
    minPlayers: number;
    maxPlayers: number;
    displayImage?: string;
    screenshots?: string[];
}