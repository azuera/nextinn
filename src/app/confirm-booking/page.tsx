'use client'

import { postBooking } from "@/lib/api/booking-api";
import { CreateBooking, DisplayBooking } from "@/lib/api/types";
import { CalendarFilled, CalendarOutlined, SearchOutlined, TeamOutlined } from "@ant-design/icons";
import { Button, Card, message, Result } from "antd";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function ConfirmBookingPage() {

    const [booking, setBooking] = useState<CreateBooking>();
    const [done, setDone] = useState<DisplayBooking>();
    const [messageApi, contextHolder] = message.useMessage();
    const router = useRouter();
    useEffect(() => {
        const stored = sessionStorage.getItem('create-booking');
        if (stored) {
            setBooking(JSON.parse(stored));
        }
    }, [])

    async function confirmBooking() {
        if (!booking) return;
        setDone(await postBooking(booking));
        sessionStorage.removeItem('create-booking');

    }
    function cancel() {
        sessionStorage.removeItem('create-booking');
        router.back();
    }


    if (!booking) {
        return (
            <>
                <h1>There are no booking awaiting</h1>
            </>
        )
    }
    if (done) {
        return (
            <Result
                status="success"
                title="Booking Placed Successfully!"
                subTitle={`You're booking for the ${done.startDate.toLocaleString()} has been sent to our team who will confirm it in the next 24 hours.`}
                extra={[
                    <Link href="/search" key="search">
                        <Button type="primary"  icon={<SearchOutlined />}>
                            Search another stay
                        </Button>
                    </Link>,
                    <Link href="/" key="home">
                        <Button>Back to Home</Button>
                    </Link>,
                ]}
            />
        );
    }
    return (
        <>

            <h1>Confirm your booking</h1>

            <p>Start date : <CalendarOutlined /> {new Date(booking.startDate).toLocaleDateString()}</p>
            <p>Duration : <CalendarFilled /> {booking.duration} days</p>
            <p> Guest Count : <TeamOutlined />{booking.guestCount}</p>
            <h2>Booked Rooms :</h2>

            <section>
                {booking.rooms.map(item =>
                    <Card key={item.id} title={item.number}>
                        <p><TeamOutlined />{item.capacity}</p>
                        <p>{item.price}€</p>
                    </Card>
                )}
            </section>

            <p>Total Price : {booking.rooms.reduce((total, item) => total + item.price, 0) * Number(booking.duration)}€</p>
            <Button color="primary" variant="solid" onClick={confirmBooking}>Confirm my booking</Button>
            <Button color="yellow" variant="solid" onClick={cancel}>Back To search</Button>
        </>
    );
}