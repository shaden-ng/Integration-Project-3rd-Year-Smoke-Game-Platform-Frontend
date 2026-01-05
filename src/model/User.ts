export type User = { // TODO maybe rename to player for backend
    id: string;
    userName: string;
    email: string;
    profilePicture?: string;
    points: number;
    roles: string[];
}