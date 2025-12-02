'use client'
import { BookingsTable } from "@/components/features/admin/bookings-table";
import { fetchBookingPage } from "@/lib/api/booking-api";
import { AdminDisplayBooking, Page } from "@/lib/api/types";
import { FrownOutlined } from "@ant-design/icons";
import { Result, Skeleton } from "antd";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";


export default function ListBookingsPage(){
   const [bookingPage, setBookingPage] = useState<Page<AdminDisplayBooking>>();
   const searchParams = useSearchParams();
   
    useEffect(() => {
        fetchData();
    }, [searchParams]);

    async function fetchData() {
        const page = searchParams.get('page') ?? '1';
        const size = searchParams.get('size') ?? '5';
        const data = await fetchBookingPage(page,size);
        setBookingPage(data);
    }

    return (
        <>
            <h1>Bookings</h1>
            {bookingPage ?
                <>
                    {bookingPage.page.totalElements > 0 ?
                        <BookingsTable bookingPage={bookingPage} onUpdate={fetchData} /> :

                        <Result
                            icon={<FrownOutlined />}
                            title="There are no booking !"
                        />
                    }

                </>
                :
                <Skeleton />
            }
        </>
    );
}