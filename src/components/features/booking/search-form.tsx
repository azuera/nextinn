'use client'

import { SearchOutlined, TeamOutlined } from "@ant-design/icons";
import { Button, DatePicker, Flex, Form, InputNumber, Space } from "antd";
import dayjs from "dayjs";
import { useRouter, useSearchParams } from "next/navigation";

const { RangePicker } = DatePicker;

export default function SearchForm() {
    const router = useRouter();
    const searchParams = useSearchParams();
    function handleSubmit(formValues: any) {
        const startDate = formValues.dates[0];
        const endDate = formValues.dates[1];
        const duration = endDate.diff(startDate, 'days');

        router.push(`/search?startDate=${startDate.format('YYYY-MM-DD')}&duration=${duration}&guestCount=${formValues.guestCount}`);
    }

    return (
        <Form onFinish={handleSubmit}>
            <Flex>
                <Form.Item label="Booking Dates"
                name="dates" 
                rules={[{ required: true, message: 'Please Select Start and End Date' }]}>
                    <RangePicker minDate={dayjs()} maxDate={dayjs().add(1,'year')} />
                </Form.Item>

                <Form.Item label="Guest Count" name="guestCount" initialValue={searchParams.get('guestCount') ?? 1}>
                        <InputNumber prefix={<TeamOutlined />} min={1} />
                    
                </Form.Item>
                <Button htmlType="submit" variant="solid" color="primary"  icon={<SearchOutlined />}>Search</Button>
            </Flex>
        </Form>
    );
}