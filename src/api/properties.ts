import api from "./axios";

export const getProperties = async () => {
    const res = await api.get("/properties");
    return res.data;
};

export const getProperty = async (id: number) => {
    const res = await api.get(`/properties/${id}`);
    return res.data;
};

export const createProperty = async (data: any) => {
    const res = await api.post("/properties", data);
    return res.data;
};