import { useState } from "react";
import {register as apiRegister, type RegisterRequest} from "../api/auth";
import { useNavigate } from "react-router-dom";

export default function Register() {
    const nav = useNavigate();
    const [email, setEmail] = useState("");
    const [pass, setPass] = useState("");
    const [name, setName] = useState("");

    const submit = async () => {
        try {
            const registrationData : RegisterRequest = {
                fullName : name,
                email : email,
                password : pass,
            }
            await apiRegister(registrationData);
            nav("/login");
        } catch {
            alert("Email already exists");
        }
    };

    return (
        <div className="flex justify-center items-center h-[80vh] bg-gray-100">
            <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
                <h2 className="text-3xl font-bold mb-6 text-center text-green-600">
                    Register
                </h2>

                <div className="flex flex-col gap-4">
                    <input
                        className="p-3 border rounded-lg focus:ring focus:ring-green-200"
                        placeholder="Name"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <input
                        className="p-3 border rounded-lg focus:ring focus:ring-green-200"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        className="p-3 border rounded-lg focus:ring focus:ring-green-200"
                        placeholder="Password"
                        type="password"
                        value={pass}
                        onChange={(e) => setPass(e.target.value)}
                    />

                    <button
                        onClick={submit}
                        className="bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
                    >
                        Create Account
                    </button>

                    <p className="text-center text-sm text-gray-500 mt-2">
                        Already have an account?{" "}
                        <a className="text-green-600" href="/login">
                            Login
                        </a>
                    </p>
                </div>
            </div>
        </div>
    );
}