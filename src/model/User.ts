export type User = { // TODO maybe rename to player for backend
    id: string;
    username: string;
    email: string;
    // profile_pic: string; // TODO
    points: number;
    roles: string[];
}