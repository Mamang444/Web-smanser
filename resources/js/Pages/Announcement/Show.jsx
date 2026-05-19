import MainLayout from "@/Layouts/MainLayout";
import { Link } from "@inertiajs/react";
import { User, CalendarDays } from "lucide-react";
import { useState } from "react";

export default function Show({ announcement, latest }) {

    const [preview, setPreview] = useState(false);

    function formatDate(dateString) {
        const date = new Date(dateString);

        return date.toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    return (
        <MainLayout>

            {/* ================= HERO ================= */}
            <section className="relative w-full h-[420px] overflow-hidden">

                {/* BACKGROUND IMAGE */}
                {announcement.image && (
                    <img
                        src={`/storage/${announcement.image}`}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                )}

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/40"></div>

                {/* CONTENT */}
                <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-end px-6 pb-14 text-white">

                    <Link
                        href="/pengumuman"
                        className="text-sm mb-4 opacity-80 hover:opacity-100 transition"
                    >
                        ← Kembali ke Pengumuman
                    </Link>

                    <div className="max-w-4xl">

                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1 rounded-full text-sm mb-5">
                            Pengumuman Sekolah
                        </div>

                        <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-5">
                            {announcement.title}
                        </h1>

                        <div className="flex flex-wrap items-center gap-5 text-sm text-gray-200">

                            <span className="flex items-center gap-2">
                                <User size={16} />
                                Admin Sekolah
                            </span>

                            <span className="opacity-50">•</span>

                            <span className="flex items-center gap-2">
                                <CalendarDays size={16} />
                                {formatDate(announcement.published_at)}
                            </span>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= CONTENT ================= */}
            <section className="bg-gray-50 py-20">

                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

                    {/* ================= MAIN CONTENT ================= */}
                    <div className="md:col-span-2">

                        {/* IMAGE */}
                        {announcement.image && (

                            <div className="bg-white rounded-3xl shadow-sm border overflow-hidden mb-8">

                                <img
                                    src={`/storage/${announcement.image}`}
                                    onClick={() => setPreview(true)}
                                    className="w-full max-h-[550px] object-contain bg-gray-100 cursor-zoom-in hover:scale-[1.01] transition duration-300"
                                />

                            </div>

                        )}

                        {/* CONTENT */}
                        <div className="bg-white rounded-3xl shadow-sm border p-8 md:p-10">

                            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                                {announcement.content}
                            </div>

                        </div>

                    </div>

                    {/* ================= SIDEBAR ================= */}
                    <div className="space-y-6">

                        <div className="bg-white rounded-3xl shadow-sm border p-6 sticky top-24">

                            <h3 className="text-xl font-bold text-gray-900 mb-6">
                                Pengumuman Terbaru
                            </h3>

                            <div className="space-y-5">

                                {latest.map((item) => (

                                    <Link
                                        key={item.id}
                                        href={`/pengumuman/${item.slug}`}
                                        className="flex gap-4 group"
                                    >

                                        {/* IMAGE */}
                                        {item.image ? (
                                            <div className="overflow-hidden rounded-xl min-w-[90px] h-[75px] bg-gray-100">

                                                <img
                                                    src={`/storage/${item.image}`}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                                />

                                            </div>
                                        ) : (
                                            <div className="min-w-[90px] h-[75px] bg-gray-200 rounded-xl"></div>
                                        )}

                                        {/* TEXT */}
                                        <div className="flex-1 border-b pb-4">

                                            <h4 className="text-sm font-semibold text-gray-800 group-hover:text-blue-600 transition line-clamp-2">
                                                {item.title}
                                            </h4>

                                            <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                                                {item.content?.replace(/<[^>]+>/g, "").substring(0, 80)}...
                                            </p>

                                        </div>

                                    </Link>

                                ))}

                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= IMAGE PREVIEW ================= */}
            {preview && (

                <div
                    onClick={() => setPreview(false)}
                    className="fixed inset-0 bg-black/90 z-[9999] flex items-center justify-center p-5"
                >

                    <img
                        src={`/storage/${announcement.image}`}
                        className="max-w-full max-h-full rounded-2xl shadow-2xl"
                    />

                </div>

            )}

        </MainLayout>
    )
}