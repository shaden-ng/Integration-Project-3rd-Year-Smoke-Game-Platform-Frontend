export type User = {
    id: string;
    userName: string;
    email: string;
    profilePicture?: string;
    points: number;
    roles: string[];
}