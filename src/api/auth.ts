import api from "./axios";

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    fullName?: string;
}

export const login = async (data: LoginRequest) => {
    const res = await api.post("/auth/login", data);
    return res.data;
};

export const register = async (data: RegisterRequest) => {
    const res = await api.post("/auth/register", data);
    return res.data;
};