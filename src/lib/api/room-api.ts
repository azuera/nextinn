import { CreateRoom, DisplayRoom, Page, UpdateRoom } from "./types";
import { axiosApi } from "./axios-api";


export async function fetchRoomPage(page: string, size: string) {
    const response = await axiosApi.get<Page<DisplayRoom>>('/api/room', { params: { page, size } });
    return response.data;
}

export async function postRoom(room: CreateRoom) {

    const response = await axiosApi.post<DisplayRoom>('/api/room', room);
    return response.data;
}

export async function roomNumberAvailable(number: string) {
    const response = await axiosApi.get<boolean>('/api/room/number/' + number);
    return response.data;
}

export async function deleteRoom(id: string) {
    await axiosApi.delete<void>('/api/room/' + id);

}

export async function patchRoom(room: UpdateRoom) {
    const response = await axiosApi.patch<DisplayRoom>('/api/room/' + room.id, room);
    return response.data
}

export async function fetchAvailableRooms(startDate: string, duration: string) {
    const response = await axiosApi.get<DisplayRoom[]>(`/api/room/available/${startDate}/${duration}`);
    return response.data;
}