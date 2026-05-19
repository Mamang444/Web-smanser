import MainLayout from "@/Layouts/MainLayout";
import { Link } from "@inertiajs/react";
import { User, CalendarDays } from "lucide-react";
import { useState } from "react";

export default function Show({ news, latest }) {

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
                {news.image && (
                    <img
                        src={`/storage/${news.image}`}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                )}

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30"></div>

                {/* CONTENT */}
                <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-end px-6 pb-14 text-white">

                    <Link
                        href="/news"
                        className="inline-flex items-center gap-2 text-sm mb-5 opacity-90 hover:opacity-100 transition"
                    >
                        ← Kembali ke Berita
                    </Link>

                    <div className="max-w-4xl">

                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-200 mb-5">

                            <span className="bg-white/15 backdrop-blur-sm px-4 py-1 rounded-full border border-white/10">
                                Berita Sekolah
                            </span>

                            <span className="flex items-center gap-2">
                                <User size={15} />
                                Admin Sekolah
                            </span>

                            <span className="flex items-center gap-2">
                                <CalendarDays size={15} />
                                {formatDate(news.created_at)}
                            </span>

                        </div>

                        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                            {news.title}
                        </h1>

                    </div>

                </div>

            </section>

            {/* ================= CONTENT ================= */}
            <section className="bg-gray-50 py-20">

                <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-3 gap-12">

                    {/* ================= MAIN CONTENT ================= */}
                    <div className="lg:col-span-2">

                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

                            {/* IMAGE */}
                            {news.image && (

                                <div className="overflow-hidden">

                                    <img
                                        src={`/storage/${news.image}`}
                                        onClick={() => setPreview(true)}
                                        className="w-full max-h-[500px] object-cover cursor-zoom-in hover:scale-[1.02] transition duration-500"
                                    />

                                </div>

                            )}

                            {/* ARTICLE */}
                            <div className="p-8 md:p-10">

                                <div className="flex items-center gap-3 text-sm text-gray-500 mb-8 border-b pb-5">

                                    <span className="flex items-center gap-2">
                                        <User size={16} />
                                        Admin Sekolah
                                    </span>

                                    <span className="w-1 h-1 rounded-full bg-gray-300"></span>

                                    <span className="flex items-center gap-2">
                                        <CalendarDays size={16} />
                                        {formatDate(news.created_at)}
                                    </span>

                                </div>

                                <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
                                    <p className="whitespace-pre-line leading-8">
                                        {news.content}
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                    {/* ================= SIDEBAR ================= */}
                    <div>

                        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-6 sticky top-24">

                            <div className="flex items-center justify-between mb-6">

                                <div>
                                    <p className="text-sm text-blue-600 font-medium">
                                        Informasi
                                    </p>

                                    <h3 className="text-2xl font-bold text-gray-900">
                                        Berita Terbaru
                                    </h3>
                                </div>

                            </div>

                            <div className="space-y-5">

                                {latest.map((item) => (

                                    <Link
                                        key={item.id}
                                        href={`/news/${item.slug}`}
                                        className="group flex gap-4 p-3 rounded-2xl hover:bg-gray-50 transition duration-300"
                                    >

                                        {/* IMAGE */}
                                        <div className="overflow-hidden rounded-xl min-w-[90px] h-[75px] bg-gray-100">

                                            {item.image ? (
                                                <img
                                                    src={`/storage/${item.image}`}
                                                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gray-200"></div>
                                            )}

                                        </div>

                                        {/* CONTENT */}
                                        <div className="flex-1">

                                            <p className="text-xs text-gray-400 mb-1">
                                                {formatDate(item.created_at)}
                                            </p>

                                            <h4 className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-blue-600 transition">
                                                {item.title}
                                            </h4>

                                            <p className="text-xs text-gray-500 mt-2 line-clamp-2 leading-relaxed">
                                                {item.content?.substring(0, 70)}...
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
                    className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center p-5 backdrop-blur-sm"
                >

                    <button
                        className="absolute top-6 right-6 text-white text-3xl hover:opacity-70 transition"
                    >
                        ×
                    </button>

                    <img
                        src={`/storage/${news.image}`}
                        className="max-w-full max-h-full rounded-2xl shadow-2xl"
                    />

                </div>

            )}

        </MainLayout>
    )
}