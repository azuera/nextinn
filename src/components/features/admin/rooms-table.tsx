'use client'

import { deleteRoom } from "@/lib/api/room-api";
import { DisplayRoom, Page } from "@/lib/api/types";
import { Button, Table, TableProps } from "antd";
import { useRouter } from "next/navigation";
import { useState } from "react";

const columns: TableProps<DisplayRoom>['columns'] = [
    { title: 'Number', dataIndex: 'number', key: 'number' },
    { title: 'Capacity', dataIndex: 'capacity', key: 'capacity' },
    { title: 'Price', dataIndex: 'price', key: 'price' }
];

interface Props {
    page: Page<DisplayRoom>;
    onEdit: (room: DisplayRoom) => void
}

export default function RoomsTable({ page, onEdit }: Props) {
    const router = useRouter();
    const [currentSelection, setCurrentSelection] = useState<DisplayRoom[]>([]);

    const rowSelection: TableProps<DisplayRoom>['rowSelection'] = {
        type: 'checkbox',
        onChange(_, selectedRows) {
            setCurrentSelection(selectedRows)

        },
    }


    async function deleteSelected() {
        // for(const item of currentSelection) {
        //     await deleteRoom(item.id);
        // }
        //Un poil plus optimisé car fait tous les deletes en parallèles
        await Promise.all(currentSelection.map(item => deleteRoom(item.id)))

        setCurrentSelection([]);
        router.push('/admin/room');
    }

    function editSelected() {
        onEdit(currentSelection[0]);
    }

    return (
        <>
            <Button variant="solid" color="yellow"
                disabled={currentSelection.length !== 1}
                onClick={editSelected}
            >Edit</Button>

            <Button variant="solid" color="danger"
                disabled={currentSelection.length < 1}
                onClick={deleteSelected}>Delete</Button>
            <Table dataSource={page.content} columns={columns} rowKey="id"
                pagination={{
                    current: page.page.number + 1,
                    total: page.page.totalElements,
                    pageSize: page.page.size
                }}
                onChange={({ current, pageSize }) => {
                    router.push(`/admin/room?page=${current}&size=${pageSize}`)
                }}
                rowSelection={rowSelection}>


            </Table>
        </>
    )
} 