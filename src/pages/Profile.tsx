import { useEffect, useState } from "react";
import { getMyBookings } from "../api/bookings";

export default function Profile() {
    const [bookings, setBookings] = useState([]);

    useEffect(() => {
        getMyBookings().then(setBookings);
    }, []);

    return (
        <div>
            <h2>My Bookings</h2>
            {bookings.map((b: any) => (
                <div key={b.id}>
                    <h4>{b.propertyTitle}</h4>
                    <p>{b.startDate} → {b.endDate}</p>
                    <p>Total: ${b.totalPrice}</p>
                </div>
            ))}
        </div>
    );
}