import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export const Header = () => {
    const { token, logout } = useAuth();

    return (
        <header className="bg-white shadow p-4 flex justify-between items-center">
            <Link to="/" className="text-xl font-bold text-blue-600">
                BookingClone
            </Link>

            <nav className="flex gap-4 items-center">
                {!token ? (
                    <>
                        <Link className="hover:text-blue-500" to="/login">Login</Link>
                        <Link className="hover:text-blue-500" to="/register">Register</Link>
                    </>
                ) : (
                    <>
                        <Link className="hover:text-blue-500" to="/profile">Profile</Link>
                        <Link className="hover:text-blue-500" to="/admin">Admin</Link>
                        <button
                            onClick={logout}
                            className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                        >
                            Logout
                        </button>
                    </>
                )}
            </nav>
        </header>
    );
};