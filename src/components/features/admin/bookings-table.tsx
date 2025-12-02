'use client'

import { deleteBooking, patchConfirmBooking } from "@/lib/api/booking-api";
import { AdminDisplayBooking, DisplayRoom, Page, SimpleCustomer } from "@/lib/api/types";
import { CheckCircleOutlined, CloseCircleOutlined } from "@ant-design/icons";
import { Button, Table, Tag, Tooltip } from "antd";
import Column from "antd/es/table/Column";
import { usePathname, useRouter } from "next/navigation";





interface Props {
    bookingPage: Page<AdminDisplayBooking>
    onUpdate?: (updated: AdminDisplayBooking) => void
}
export function BookingsTable({ bookingPage, onUpdate = () => { } }: Props) {
    const pathname = usePathname();
    const router = useRouter();

    async function confirm(booking: AdminDisplayBooking) {
        await patchConfirmBooking(booking.id);
        onUpdate(booking);
    }

    async function refuse(booking: AdminDisplayBooking) {
        await deleteBooking(booking.id);
        onUpdate(booking);
    }

    return (
        <Table<AdminDisplayBooking> dataSource={bookingPage.content} rowKey="id"

            pagination={{
                hideOnSinglePage: true,
                current: bookingPage.page.number + 1,
                total: bookingPage.page.totalElements,
                pageSize: bookingPage.page.size
            }}
            onChange={({ current, pageSize }) => {
                router.push(`${pathname}?page=${current}&size=${pageSize}`)
            }}
        // onRow={(data) => ({
        //     style:{backgroundColor:data.confirmed ? 'rgba(0,255,0,0.1)':'rgba(255,0,0,0.1)'}
        // })}
        >
            <Column title="Customer" dataIndex="customer" render={
                (customer: SimpleCustomer) => <>{customer.firstName} {customer.name}</>
            } />
            <Column title="Start Date" dataIndex="startDate" render={
                (value) => <>{new Date(value).toLocaleDateString()}</>
            } />
            <Column title="Duration" dataIndex="duration" />
            <Column title="Total Price" dataIndex="total" />
            <Column title="Guest count" dataIndex="guestCount" />
            <Column title="Rooms" dataIndex="rooms" render={
                (value: DisplayRoom[]) =>
                    <>
                        {value.map(item => <Tag key={item.id} color="geekblue">{item.number}</Tag>)}
                    </>
            } />
            <Column title="Confirmed" dataIndex="confirmed" render={
                (value: boolean, booking: AdminDisplayBooking) =>
                    <>
                        {value ? <p>Confirmed</p>
                            :
                            <>
                                <Tooltip title="confirm">
                                    <Button color="green" variant="solid" onClick={() => confirm(booking)}><CheckCircleOutlined /></Button>
                                </Tooltip>
                                <Tooltip title="refuse">
                                    <Button color="red" variant="solid" onClick={() => refuse(booking)}><CloseCircleOutlined /></Button>
                                </Tooltip>
                            </>
                        }
                    </>
            } />
        </Table>
    );
}