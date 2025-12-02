import type { Metadata } from "next";
import "./globals.css";
import { Flex, Layout, Menu } from 'antd';
import { Content, Footer, Header } from "antd/es/layout/layout";
import Image from "next/image";
import Link from "next/link";
import { AntdRegistry } from "@ant-design/nextjs-registry";


export const metadata: Metadata = {
  title: "NextInn",
  description: "The place to book a room",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <AntdRegistry>
          <Layout>
            <Header>
              <Flex style={{ height: '100%' }} align="center">
                <Image src="/inn-logo.svg" alt="Logo of a bed" width={221} height={150} style={{ width: '70px' }} />
                <p style={{ color: 'white', margin: '10px' }}>The Inn</p>
                <Menu
                  style={{ minWidth: 0, flex: "auto" }}
                  mode="horizontal"
                  theme="dark"
                  items={[
                    { label: <Link href="/">Home</Link>, key: 'home' },
                    { label: <Link href="/search">Search</Link>, key: 'search' },
                    {
                      label: 'Admin', key: 'admin', children: [
                        { label: <Link href="/admin/room">Room</Link>, key: 'room' },
                        { label: <Link href="/admin/list-bookings">List Bookings</Link>, key: 'list-bookings' },
                        { label: <Link href="/admin/bookings-awaiting">Booking Awaiting Confirmation</Link>, key: 'bookings-awaiting' }
                      ]
                    }
                  ]}
                />
              </Flex>
            </Header>
            <Content style={{ padding: '30px' }}>
              {children}

            </Content>
            <Footer>

            </Footer>
          </Layout>
        </AntdRegistry>
      </body>
    </html>
  );
}
