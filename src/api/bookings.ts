import api from "./axios";

export const createBooking = async (data: any) => {
    const res = await api.post("/bookings", data);
    return res.data;
};

export const getMyBookings = async () => {
    const res = await api.get("/bookings/me");
    return res.data;
};