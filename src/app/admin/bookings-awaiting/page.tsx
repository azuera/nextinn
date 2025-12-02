'use client'

import { BookingsTable } from "@/components/features/admin/bookings-table";
import { fetchBookingsAwaitingConfirmation } from "@/lib/api/booking-api";
import { AdminDisplayBooking, Page } from "@/lib/api/types";
import { SmileOutlined } from "@ant-design/icons";
import { Result, Skeleton } from "antd";
import { useEffect, useState } from "react";

export default function BookingsAwaitingPage() {

    const [bookingPage, setBookingPage] = useState<Page<AdminDisplayBooking>>();
    useEffect(() => {
        fetchData();
    }, []);

    async function fetchData() {
        const data = await fetchBookingsAwaitingConfirmation();
        setBookingPage(data);
    }

    return (
        <>
            <h1>Bookings Awaiting Confirmation</h1>
            {bookingPage ?
                <>
                    {bookingPage.page.totalElements > 0 ?
                        <BookingsTable bookingPage={bookingPage} onUpdate={fetchData} /> :

                        <Result
                            icon={<SmileOutlined />}
                            title="There are no booking awaiting confirmation!"
                        />
                    }

                </>
                :
                <Skeleton />
            }
        </>
    );
}