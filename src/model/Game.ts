export type Game = {
    id: string;
    name: string;
    description: string;
    url: string;
    price: number;
    minPlayers: number;
    maxPlayers: number;
    bannerImage?: string;
    displayImage?: string;
    screenshots?: string[];
    requirements: string[];
    features: string[];
    developer: string;
    releaseDate: string;
}