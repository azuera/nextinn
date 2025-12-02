import RoomAdmin from "@/components/features/admin/room-admin";
import { fetchRoomPage } from "@/lib/api/room-api";


export default async function AdminRoom({searchParams}:PageProps<'/admin/room'>) {
    const {page='1',size='5'} = await searchParams;
    const roomPage = await fetchRoomPage(page as string,size as string);
    
    return (
        <>
            <h1>Room Admin</h1>
            <RoomAdmin roomPage={roomPage} />
        </>
    );
}