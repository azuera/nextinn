import SearchForm from "@/components/features/booking/search-form";
import SelectableRooms from "@/components/features/booking/selectable-rooms";
import { fetchAvailableRooms } from "@/lib/api/room-api";
import { DisplayRoom } from "@/lib/api/types";



export default async function SearchPage({ searchParams }: PageProps<'/search'>) {
    const { startDate, duration, guestCount } = await searchParams;
    let availableRooms: DisplayRoom[] | null = null;
    if (startDate && duration) {
        availableRooms = await fetchAvailableRooms(startDate as string, duration as string);
    }
    return (
        <>
            <h1>Search for available rooms</h1>
            <SearchForm />
            {availableRooms?.length == 0 &&
                <p>There does not seems to be any available rooms for the date you entered</p>
            }
            {availableRooms?.length &&
                <>
                    <p>{availableRooms.length} rooms available for the {new Date(startDate as string).toLocaleDateString()} for {duration} day and {guestCount} guests</p>
                    <SelectableRooms rooms={availableRooms} />
                </>
            }
        </>
    );
}