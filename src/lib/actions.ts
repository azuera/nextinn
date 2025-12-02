'use server'

import { revalidatePath } from "next/cache"
import { redirect } from "next/navigation";


export async function revalidateRooms() {
    redirect('/admin/room');
}

export async function revalidateBookings() {
    revalidatePath('/admin/bookings-awaiting');
    revalidatePath('/admin/list-bookings');
}