import { useState } from "react";
import {login as apiLogin, type LoginRequest} from "../api/auth";
import { useNavigate } from "react-router-dom";
import {useAuth} from "../context/AuthContext.tsx";

export default function Login() {
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const auth = useAuth();

    const submit = async () => {
        try {
            const loginData : LoginRequest = {
                email: email,
                password: pass,
            }
            const responseData = await apiLogin(loginData);
            auth.login(responseData.token)

            await nav("/");
        } catch {
            alert("Invalid credentials");
        }
    };

    return (
        <div className="flex justify-center items-center h-[80vh] bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-blue-600">
                    Login
                </h2>

                <div className="flex flex-col gap-4">
                    <input
                        className="p-3 border rounded-lg focus:ring focus:ring-blue-200"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        className="p-3 border rounded-lg focus:ring focus:ring-blue-200"
                        placeholder="Password"
                        type="password"
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                    />

                    <button
                        onClick={submit}
                        className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition"
                    >
                        Sign In
                    </button>

                    <p className="text-center text-sm text-gray-500 mt-2">
                        Don’t have an account?{" "}
                        <a className="text-blue-600" href="/register">
                            Register
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}