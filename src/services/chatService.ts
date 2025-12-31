import axios from 'axios';
import type {ChatRoom} from "../model/Chatroom.ts";
import type {Message, SendMessageRequest} from "../model/Message.ts";


const API_BASE = '/api/chat';

export async function getLobbyChatRoom(lobbyId: string): Promise<ChatRoom> {
    const {data} = await axios.get(`${API_BASE}/rooms/lobby/${lobbyId}`);
    return data;
}

export async function getMatchChatRoom(lobbyId: string): Promise<ChatRoom> {
    const { data } = await axios.get(`${API_BASE}/rooms/match/${lobbyId}`);
    return data;
}

export async function getChatRoom(chatRoomId: string): Promise<ChatRoom> {
    const { data } = await axios.get(`${API_BASE}/rooms/${chatRoomId}`);
    return data;
}

export async function getAllMessages(chatRoomId: string): Promise<Message[]> {
    const { data } = await axios.get(`${API_BASE}/rooms/${chatRoomId}/messages/all`);
    return data;
}

export async function getMessages(
    chatRoomId: string,
    page: number = 0,
    size: number = 50
): Promise<{ content: Message[]; totalPages: number; totalElements: number }> {
    const { data } = await axios.get(
        `${API_BASE}/rooms/${chatRoomId}/messages?page=${page}&size=${size}`
    );
    return data;
}

export async function sendMessage(
    chatRoomId: string,
    content: string,
    playerId: string
): Promise<Message> {
    const { data } = await axios.post(
        `${API_BASE}/rooms/${chatRoomId}/messages`,
        { content } as SendMessageRequest,
        { headers: { 'X-Player-Id': playerId } }
    );
    return data;
}

export async function createPrivateChatRoom(
    playerId: string,
    otherPlayerId: string
): Promise<ChatRoom> {
    const { data } = await axios.post(
        `${API_BASE}/rooms/private?otherPlayerId=${otherPlayerId}`,
        {},
        { headers: { 'X-Player-Id': playerId } }
    );
    return data;
}

export async function getPrivateChats(playerId: string): Promise<ChatRoom[]> {
    const { data } = await axios.get(`${API_BASE}/rooms/private`, {
        headers: { 'X-Player-Id': playerId }
    });
    return data;
}

export async function getPrivateChatWith(
    playerId: string,
    otherPlayerId: string
): Promise<ChatRoom> {
    const { data } = await axios.get(
        `${API_BASE}/rooms/private/with/${otherPlayerId}`,
        { headers: { 'X-Player-Id': playerId } }
    );
    return data;
}

export async function closeChatRoom(chatRoomId: string): Promise<void> {
    await axios.post(`${API_BASE}/rooms/${chatRoomId}/close`);
}