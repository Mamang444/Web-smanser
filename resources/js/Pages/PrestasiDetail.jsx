import MainLayout from "@/Layouts/MainLayout";
import { CalendarDays, Trophy } from "lucide-react";
import { useState } from "react";
import { Link } from "@inertiajs/react";

export default function PrestasiDetail({ prestasi }) {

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
                {prestasi.image && (
                    <img
                        src={`/storage/${prestasi.image}`}
                        className="absolute inset-0 w-full h-full object-cover"
                    />
                )}

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30"></div>

                {/* CONTENT */}
                <div className="relative z-10 max-w-7xl mx-auto h-full flex flex-col justify-end px-6 pb-14 text-white">

                    <Link
                        href="/prestasi"
                        className="inline-flex items-center gap-2 text-sm mb-5 opacity-90 hover:opacity-100 transition"
                    >
                        ← Kembali ke Prestasi
                    </Link>

                    <div className="max-w-4xl">

                        {/* META */}
                        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-200 mb-5">

                            <span className="bg-white/15 backdrop-blur-sm px-4 py-1 rounded-full border border-white/10">
                                Prestasi Sekolah
                            </span>

                            <span className="flex items-center gap-2">
                                <CalendarDays size={15} />
                                {formatDate(prestasi.created_at)}
                            </span>

                            <span className="flex items-center gap-2 text-yellow-300">
                                <Trophy size={15} />
                                Prestasi {prestasi.category}
                            </span>

                        </div>

                        {/* TITLE */}
                        <h1 className="text-3xl md:text-5xl font-bold leading-tight">
                            {prestasi.title}
                        </h1>

                    </div>

                </div>

            </section>

            {/* ================= CONTENT ================= */}
            <section className="bg-gray-50 py-20">

                <div className="max-w-5xl mx-auto px-6">

                    <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">

                        {/* IMAGE */}
                        {prestasi.image && (

                            <div className="overflow-hidden">

                                <img
                                    src={`/storage/${prestasi.image}`}
                                    onClick={() => setPreview(true)}
                                    className="w-full max-h-[550px] object-cover cursor-zoom-in hover:scale-[1.02] transition duration-500"
                                />

                            </div>

                        )}

                        {/* CONTENT */}
                        <div className="p-8 md:p-10">

                            {/* META */}
                            <div className="flex flex-wrap items-center gap-5 mb-8 border-b border-gray-100 pb-5">

                                <div className="flex items-center gap-2 text-sm text-gray-500">
                                    <CalendarDays size={16} />
                                    {formatDate(prestasi.created_at)}
                                </div>

                                <div className="flex items-center gap-2 text-yellow-600 font-semibold text-sm">
                                    <Trophy size={16} />
                                    Prestasi {prestasi.category}
                                </div>

                            </div>

                            {/* TITLE */}
                            <h2 className="text-3xl font-bold text-gray-900 leading-tight mb-8">
                                {prestasi.title}
                            </h2>

                            {/* DESCRIPTION */}
                            <div className="prose prose-lg max-w-none text-gray-700">

                                <p className="leading-8 whitespace-pre-line">
                                    {prestasi.description}
                                </p>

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
                        src={`/storage/${prestasi.image}`}
                        className="max-w-full max-h-full rounded-2xl shadow-2xl"
                    />

                </div>

            )}

        </MainLayout>
    );
}