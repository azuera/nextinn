'use client'
import { CreateBooking, DisplayRoom } from "@/lib/api/types";
import { ScheduleOutlined, TeamOutlined } from "@ant-design/icons";
import { Button, Card, Col, FloatButton, message, Row } from "antd";
import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";


interface Props {
    rooms: DisplayRoom[]
}
export default function SelectableRooms({ rooms }: Props) {
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();

    const [selectedRooms, setSelectedRooms] = useState<DisplayRoom[]>([]);
    const searchParams = useSearchParams();

    const canValidate = useMemo(() => 
        rooms.length > 0 && selectedRooms.length > 0 && searchParams.has('startDate')
    && searchParams.has('duration') && searchParams.has('guestCount'),
    [searchParams,rooms,selectedRooms]);


    function select(room: DisplayRoom) {
        if (selectedRooms.includes(room)) {
            setSelectedRooms(selectedRooms.filter(item => item != room));
        } else {
            setSelectedRooms([...selectedRooms, room])
        }
    }

    function validateBooking() {

        if(selectedRooms.reduce((total,item )=> total+item.capacity,0) < Number(searchParams.get('guestCount'))) {
            messageApi.open({
                type: 'error',
                content: `You don't have enough capacity for all your guests`
            });
            return;
        }
        const booking:CreateBooking = {
            duration:searchParams.get('duration')!,
            guestCount: searchParams.get('guestCount')!,
            startDate: searchParams.get('startDate')!,
            rooms:selectedRooms
        }
        sessionStorage.setItem('create-booking', JSON.stringify(booking))
        router.push('/confirm-booking');
    }

    return (
        <Row gutter={[20, 20]} >
            {contextHolder}
            {canValidate && <FloatButton onClick={validateBooking} icon={<ScheduleOutlined />}></FloatButton>}
            {rooms.map(item =>
                <Col key={item.id} xs={24} md={12} lg={6}>
                    <Card title={item.number}
                        hoverable={true}
                        style={{borderColor: selectedRooms.includes(item) ? 'blue':''}}
                        extra={
                            <Button
                                variant="outlined"
                                color="primary"
                                onClick={() => select(item)}>{selectedRooms.includes(item) ? 'Unselect' : 'Select'}</Button>
                        }>
                        <p><TeamOutlined />{item.capacity}</p>
                        <p>{item.price}€ per night</p>
                    </Card>
                </Col>
            )}


        </Row>
    );
}