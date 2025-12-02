'use client'

import { patchRoom, postRoom, roomNumberAvailable } from "@/lib/api/room-api";
import { CreateRoom, DisplayRoom } from "@/lib/api/types";
import { TeamOutlined } from "@ant-design/icons";
import { Button, Form, Input, InputNumber, message, Space } from "antd";

import { useRouter } from "next/navigation";
import { useState } from "react";

interface Props {
    roomEdit?:DisplayRoom
}

export default function RoomForm({roomEdit}:Props) {
    const navigation = useRouter();
    const [messageApi, contextHolder] = message.useMessage();
    const [submitting,setSubmitting] = useState(false);
    async function handleSubmit(room: CreateRoom) {
        setSubmitting(true)
        try {

            if(roomEdit) {
                await patchRoom({id:roomEdit.id, ...room})
            } else {
                await postRoom(room);

            }
            messageApi.open({
                type: 'success',
                content: 'Room ' + room.number + ' has been '+(roomEdit?'modified':'added')+' successfully'
            });
            navigation.push("/admin/room");
        } catch (e: any) {
            messageApi.open({
                type: 'error',
                content: e.response?.data?.detail ?? 'There has been an error on the server'
            });
        }
        setSubmitting(false);
    }

    return (
        <Form onFinish={handleSubmit} initialValues={roomEdit}>
            {contextHolder}
            <Form.Item<CreateRoom>
                label="Number"
                name="number"
                validateDebounce={1000}
                rules={[{ required: true, message: 'A room number is required' },
                {
                    message: 'Room Number already used',
                    validator: async (_, value) => {
                        if(roomEdit?.number == value) return;
                        if(!(await roomNumberAvailable(value))) {
                            throw new Error('Room Number already used')
                        }

                    }
                }
                ]}
            >
                <Input />
            </Form.Item>

            <Form.Item<CreateRoom>
                label="Capacity"
                name="capacity"
                rules={[{ required: true, message: 'A capacity is required' }]}
                initialValue={1}

            >
                
                    <InputNumber prefix={<TeamOutlined />} min={1} />

            </Form.Item>

            <Form.Item<CreateRoom>
                label="Price"
                name="price"
                rules={[{ required: true, message: 'A price is required' }]}
            >
                <InputNumber min={1} prefix="€" />
            </Form.Item>
            <Form.Item label={null}>
                <Button type="primary" htmlType="submit" loading={submitting}>
                    Submit
                </Button>
            </Form.Item>
        </Form>

    );
}