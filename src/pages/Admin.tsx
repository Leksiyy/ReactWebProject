import { useEffect, useState } from "react";
import { getProperties, createProperty } from "../api/properties";
import api from "../api/axios";

export default function Admin() {
    const [list, setList] = useState<any[]>([]);
    const [title, setTitle] = useState("");
    const [desc, setDesc] = useState("");
    const [location, setLocation] = useState("");
    const [price, setPrice] = useState("");

    const load = () => {
        getProperties().then(setList);
    };

    useEffect(() => {
        load();
    }, []);

    const create = async () => {
        if (!title || !price) return alert("Title and price are required");

        await createProperty({
            title,
            description: desc,
            location,
            pricePerNight: Number(price),
        });

        setTitle("");
        setDesc("");
        setPrice("");
        setLocation("");

        load();
    };

    const remove = async (id: number) => {
        if (!confirm("Delete?")) return;
        await api.delete(`/properties/${id}`);
        load();
    };

    return (
        <div className="p-6">
            <h2 className="text-3xl font-bold mb-4">Admin Panel</h2>

            {/* Create form */}
            <div className="bg-white p-4 rounded shadow mb-6">
                <h3 className="text-xl font-bold mb-3">Create Property</h3>

                <div className="grid grid-cols-1 gap-3">
                    <input className="p-2 border rounded" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} />
                    <input className="p-2 border rounded" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} />
                    <input className="p-2 border rounded" placeholder="Price per night" type="number" value={price} onChange={(e) => setPrice(e.target.value)} />
                    <textarea className="p-2 border rounded" placeholder="Description" value={desc} onChange={(e) => setDesc(e.target.value)} />

                    <button
                        onClick={create}
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                    >
                        Add Property
                    </button>
                </div>
            </div>

            {/* List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {list.map((p) => (
                    <div key={p.id} className="bg-white p-4 rounded shadow">
                        <h4 className="text-xl font-semibold">{p.title}</h4>
                        <p>{p.location}</p>
                        <p>${p.pricePerNight}/night</p>

                        <button
                            onClick={() => remove(p.id)}
                            className="mt-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                            Delete
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}