'use client'

import { Button, Modal } from "antd";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

interface Props {
    linkPart: string;
    children: React.ReactNode;
}
export default function LinkModal({ children, linkPart }: Props) {
    const pathname = usePathname()
    const params = useSearchParams();
    const cleanedParams = new URLSearchParams(params);
    cleanedParams.delete(linkPart);
    
    const [isOpen,setIsOpen] = useState(false);

    useEffect(() => {
        setIsOpen(!!params.get(linkPart))
    },[params]);
    return (
        
            <Modal open={isOpen}
                closable={false}
                destroyOnHidden={true}
                footer={
                    <Link href={{pathname, query:cleanedParams.toString()}}>
                        <Button color="primary">Cancel</Button>
                    
                    </Link>
                }
            >
                {children}
            </Modal>
        
    );
}