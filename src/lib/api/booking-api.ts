import { axiosApi } from "./axios-api";
import { AdminDisplayBooking, CreateBooking, DisplayBooking, Page } from "./types";

export async function postBooking(booking:CreateBooking) {
    const response = await axiosApi.post<DisplayBooking>('/api/booking', booking);
    return response.data;
}

export async function patchConfirmBooking(id:string) {
    await axiosApi.patch<void>('/api/booking/confirm/'+id);
}

export async function deleteBooking(id:string) {
    await axiosApi.delete<void>('/api/booking/'+id);
}

export async function fetchBookingsAwaitingConfirmation() {
    const response = await axiosApi.get<Page<AdminDisplayBooking>>('/api/booking', {params:{awaitingConfirm:true}});
    return response.data;
}


export async function fetchBookingPage(page:string,size:string) {
    const response = await axiosApi.get<Page<AdminDisplayBooking>>('/api/booking', {params:{page,size}});
    return response.data;
}