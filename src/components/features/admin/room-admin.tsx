'use client'

import LinkModal from "@/components/ui/LinkModal"
import { Button, DatePicker } from "antd"
import Link from "next/link"
import RoomForm from "./room-form"
import RoomsTable from "./rooms-table"
import { DisplayRoom, Page } from "@/lib/api/types"
import { useState } from "react"
import { useRouter } from "next/navigation"


interface Props {
    roomPage:Page<DisplayRoom>
}
export default function RoomAdmin({roomPage}:Props) {
    const [toEdit, setToEdit] = useState<DisplayRoom>();
    const router = useRouter()

    function handleEdit(value:DisplayRoom) {
        router.push('/admin/room?newRoom=true')
        setToEdit(value);
    }
    return (
        <>
        
            <Link href={{ query: { newRoom: true } }}>
                <Button variant="solid" color="primary">Add Room</Button>
            </Link>
            <RoomsTable page={roomPage} onEdit={handleEdit} />
            <LinkModal linkPart="newRoom">
                <RoomForm roomEdit={toEdit} />
            </LinkModal>
        </>
    )

}