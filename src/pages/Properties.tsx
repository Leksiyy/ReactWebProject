import { useEffect, useState } from "react";
import { getProperties } from "../api/properties";
import { Link } from "react-router-dom";

export default function Properties() {
    const [list, setList] = useState<any[]>([]);
    const [filtered, setFiltered] = useState<any[]>([]);

    const [search, setSearch] = useState("");
    const [location, setLocation] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    useEffect(() => {
        getProperties().then((data) => {
            setList(data);
            setFiltered(data);
        });
    }, []);

    // FILTER LOGIC
    useEffect(() => {
        let filteredProps = [...list];

        if (search) {
            filteredProps = filteredProps.filter((p) =>
                p.title.toLowerCase().includes(search.toLowerCase())
            );
        }

        if (location) {
            filteredProps = filteredProps.filter((p) =>
                (p.location || "").toLowerCase().includes(location.toLowerCase())
            );
        }

        if (maxPrice) {
            filteredProps = filteredProps.filter((p) => p.pricePerNight <= Number(maxPrice));
        }

        setFiltered(filteredProps);
    }, [search, location, maxPrice, list]);

    return (
        <div className="p-6">
            <h2 className="text-3xl font-bold mb-4">Properties</h2>

            {/* Filters */}
            <div className="mb-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                <input
                    className="p-2 border rounded"
                    placeholder="Search by title…"
                    onChange={(e) => setSearch(e.target.value)}
                />
                <input
                    className="p-2 border rounded"
                    placeholder="Location…"
                    onChange={(e) => setLocation(e.target.value)}
                />
                <input
                    className="p-2 border rounded"
                    type="number"
                    placeholder="Max price"
                    onChange={(e) => setMaxPrice(e.target.value)}
                />
            </div>

            {/* Properties List */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {filtered.map((p) => (
                    <Link
                        key={p.id}
                        to={`/property/${p.id}`}
                        className="bg-white p-4 rounded shadow hover:shadow-lg transition"
                    >
                        <h4 className="text-xl font-semibold mb-2">{p.title}</h4>
                        <p className="text-gray-600">{p.location}</p>
                        <p className="mt-2 font-bold">${p.pricePerNight}/night</p>
                    </Link>
                ))}
            </div>
        </div>
    );
}