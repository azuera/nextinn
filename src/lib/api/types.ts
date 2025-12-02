export interface DisplayRoom {
    id: string;
    capacity: number;
    price: number;
    number: string;
}

export interface CreateRoom {

    capacity: number;
    price: number;
    number: string;
}

export interface UpdateRoom extends CreateRoom {
    id: string;
}

export interface Page<T> {
    content:T[];
    page: {
        number:number;
        size:number;
        totalElements:number;
        totalPages:number;
    }
}

export interface CreateBooking{
    rooms:DisplayRoom[];
    startDate:string|Date;
    duration:number|string;
    guestCount:number|string;
}

export interface DisplayBooking extends CreateBooking{
    id:string;
    total:number;
    confirmed:boolean;
}

export interface AdminDisplayBooking extends DisplayBooking {
    customer:SimpleCustomer;
}

export interface SimpleCustomer {
    id:string;
    name:string;
    firstName:string;
    email:string;
}