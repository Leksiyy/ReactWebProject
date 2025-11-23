import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProperty } from "../api/properties";
import { createBooking } from "../api/bookings";
import { useAuth } from "../context/AuthContext";

function formatDateShort(d: string | Date) {
    const dt = new Date(d);
    return dt.toLocaleDateString();
}

export default function PropertyDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { token } = useAuth();

    const [property, setProperty] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    // images slider state
    const [activeIdx, setActiveIdx] = useState(0);

    // booking form state
    const [startDate, setStartDate] = useState<string>("");
    const [endDate, setEndDate] = useState<string>("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!id) return;
        setLoading(true);
        getProperty(Number(id))
            .then((p) => {
                if (!p.images || p.images.length === 0) {
                    p.images = [
                        "https://picsum.photos/900/600?random=1",
                        "https://picsum.photos/900/600?random=2",
                        "https://picsum.photos/900/600?random=3",
                    ];
                }
                setProperty(p);
            })
            .catch(() => {
                alert("Не удалось загрузить объект");
            })
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-[60vh]">
                <div className="text-gray-500">Loading…</div>
            </div>
        );
    }

    if (!property) {
        return (
            <div className="p-6">
                <h2 className="text-xl font-semibold">Объект не найден</h2>
            </div>
        );
    }

    const nights = (() => {
        if (!startDate || !endDate) return 0;
        const s = new Date(startDate);
        const e = new Date(endDate);
        const diff = Math.ceil((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
        return diff > 0 ? diff : 0;
    })();

    const totalPrice = (nights * (property.pricePerNight ?? 0)).toFixed(2);

    const handleBook = async () => {
        if (!token) {
            navigate("/login");
            return;
        }

        if (!startDate || !endDate) {
            alert("Выберите даты начала и конца бронирования");
            return;
        }

        if (new Date(endDate) <= new Date(startDate)) {
            alert("Дата окончания должна быть позже даты начала");
            return;
        }

        setSubmitting(true);
        try {
            await createBooking({
                propertyId: Number(property.id),
                startDate,
                endDate,
            });
            alert("Бронирование успешно создано");
            navigate("/profile");
        } catch (err: any) {
            alert(err?.response?.data?.error ?? "Ошибка при бронировании");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="p-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-white rounded-lg shadow overflow-hidden">
                        <div className="relative">
                            <img
                                src={property.images[activeIdx]}
                                alt={property.title}
                                className="w-full h-80 object-cover"
                            />

                            <button
                                onClick={() =>
                                    setActiveIdx((i) =>
                                        i === 0 ? property.images.length - 1 : i - 1
                                    )
                                }
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 bg-black/40 text-white p-2 rounded-full"
                            >
                                ‹
                            </button>
                            <button
                                onClick={() =>
                                    setActiveIdx((i) => (i === property.images.length - 1 ? 0 : i + 1))
                                }
                                className="absolute right-3 top-1/2 transform -translate-y-1/2 bg-black/40 text-white p-2 rounded-full"
                            >
                                ›
                            </button>
                        </div>

                        <div className="p-4 flex gap-2 overflow-x-auto">
                            {property.images.map((img: string, idx: number) => (
                                <img
                                    key={idx}
                                    src={img}
                                    alt={`thumb-${idx}`}
                                    onClick={() => setActiveIdx(idx)}
                                    className={`w-24 h-16 object-cover rounded cursor-pointer border ${
                                        idx === activeIdx ? "ring-2 ring-blue-500" : "opacity-80"
                                    }`}
                                />
                            ))}
                        </div>

                        <div className="p-6 border-t">
                            <div className="flex items-start justify-between">
                                <div>
                                    <h1 className="text-2xl font-bold">{property.title}</h1>
                                    <p className="text-sm text-gray-500 mt-1">{property.location}</p>
                                </div>

                                <div className="text-right">
                                    <div className="text-xl font-semibold">${property.pricePerNight}</div>
                                    <div className="text-xs text-gray-500">за ночь</div>
                                </div>
                            </div>

                            <div className="mt-4 text-gray-700 whitespace-pre-line">
                                {property.description || "Описание отсутствует."}
                            </div>

                            <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                                <div className="bg-gray-50 p-3 rounded">
                                    <div className="font-medium">Гостей</div>
                                    <div className="text-gray-600">{property.guests ?? "до 4"}</div>
                                </div>
                                <div className="bg-gray-50 p-3 rounded">
                                    <div className="font-medium">Удобства</div>
                                    <div className="text-gray-600">{(property.amenities || []).slice(0,3).join(", ") || "—"}</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="md:col-span-2 bg-white p-4 rounded shadow">
                            <h3 className="font-semibold mb-2">Отзывы</h3>
                            <p className="text-sm text-gray-500">Пока отзывов нет — это шаблон для отзывов.</p>

                            <div className="mt-4 space-y-3">
                                {/* <div className="p-3 border rounded">
                  <div className="flex justify-between">
                    <div className="font-medium">Ivan</div>
                    <div className="text-sm text-gray-500">2025-11-20</div>
                  </div>
                  <div className="text-sm text-gray-700 mt-1">Очень крутое место</div>
                </div> */}
                            </div>
                        </div>

                        <div className="bg-white p-4 rounded shadow">
                            <h3 className="font-semibold mb-2">Хост</h3>
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">H</div>
                                <div>
                                    <div className="font-medium">{property.hostName ?? "Хост"}</div>
                                    <div className="text-sm text-gray-500">Ответит быстрее всего в течение дня</div>
                                </div>
                            </div>

                            <div className="mt-4">
                                <h4 className="font-medium">Локация</h4>
                                <div className="text-sm text-gray-600">{property.location}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <aside className="sticky top-6">
                    <div className="bg-white p-5 rounded-lg shadow">
                        <div className="flex items-center justify-between">
                            <div>
                                <div className="text-lg font-semibold">${property.pricePerNight}</div>
                                <div className="text-sm text-gray-500">за ночь</div>
                            </div>
                            <div className="text-right text-sm text-gray-500">Без предоплаты</div>
                        </div>

                        <div className="mt-4 space-y-3">
                            <div>
                                <label className="block text-xs text-gray-600 mb-1">Check-in</label>
                                <input
                                    type="date"
                                    value={startDate}
                                    onChange={(e) => setStartDate(e.target.value)}
                                    className="w-full p-2 border rounded"
                                />
                            </div>

                            <div>
                                <label className="block text-xs text-gray-600 mb-1">Check-out</label>
                                <input
                                    type="date"
                                    value={endDate}
                                    onChange={(e) => setEndDate(e.target.value)}
                                    className="w-full p-2 border rounded"
                                />
                            </div>

                            <div className="p-3 bg-gray-50 rounded text-sm">
                                <div className="flex justify-between">
                                    <div>Ночей</div>
                                    <div>{nights}</div>
                                </div>
                                <div className="flex justify-between mt-2 font-semibold">
                                    <div>Итого</div>
                                    <div>${totalPrice}</div>
                                </div>
                            </div>

                            <button
                                onClick={handleBook}
                                disabled={submitting}
                                className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 disabled:opacity-60"
                            >
                                {token ? (submitting ? "Бронируем..." : "Забронировать") : "Войдите, чтобы забронировать"}
                            </button>

                            <div className="text-xs text-gray-500 mt-2">
                                Отмены и правила зависят от хоста. Здесь можно добавить условия.
                            </div>
                        </div>
                    </div>

                    <div className="mt-4 bg-white p-4 rounded shadow text-sm">
                        <div className="font-medium mb-1">Политика безопасности</div>
                        <div className="text-gray-500">Не гарантируется возврат при отмене.</div>
                    </div>
                </aside>
            </div>
        </div>
    );
}