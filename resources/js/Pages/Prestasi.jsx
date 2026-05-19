import MainLayout from "@/Layouts/MainLayout";
import { Trophy, CalendarDays, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Prestasi({ prestasi }) {

    const nasional = prestasi.filter(
        item => item.category?.toLowerCase() === "nasional"
    );

    const provinsi = prestasi.filter(
        item => item.category?.toLowerCase() === "provinsi"
    );

    const kabupaten = prestasi.filter(
        item => item.category?.toLowerCase() === "kabupaten"
    );

    const renderPrestasi = (data, color) => {

        if (data.length === 0) {
            return (
                <div className="bg-white border border-gray-100 rounded-2xl p-8 text-center shadow-sm">
                    <p className="text-gray-500 text-sm">
                        Belum ada data prestasi.
                    </p>
                </div>
            );
        }

        return (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-7">

                {data.map((item, index) => (

                    <motion.a
                        key={item.id}
                        href={`/prestasi/${item.slug}`}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.5,
                            delay: index * 0.08
                        }}
                        viewport={{ once: true }}
                        className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition duration-500"
                    >

                        {/* IMAGE */}
                        <div className="relative overflow-hidden">

                            {item.image ? (
                                <img
                                    src={`/storage/${item.image}`}
                                    className="w-full h-52 object-cover group-hover:scale-110 transition duration-700"
                                />
                            ) : (
                                <div className="w-full h-52 bg-gray-100"></div>
                            )}

                            {/* OVERLAY */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>

                            {/* CATEGORY */}
                            <div className="absolute top-4 left-4">

                                <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white backdrop-blur-md
                                    ${color === "red" && "bg-red-500/90"}
                                    ${color === "blue" && "bg-blue-500/90"}
                                    ${color === "green" && "bg-green-500/90"}
                                `}>
                                    Prestasi {item.category}
                                </span>

                            </div>

                        </div>

                        {/* CONTENT */}
                        <div className="p-5">

                            {/* DATE */}
                            <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">

                                <CalendarDays size={15} />

                                <span>
                                    {new Date(item.created_at).toLocaleDateString("id-ID", {
                                        day: "numeric",
                                        month: "long",
                                        year: "numeric"
                                    })}
                                </span>

                            </div>

                            {/* TITLE */}
                            <h3 className="text-lg font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-blue-700 transition">

                                {item.title}

                            </h3>

                            {/* DESCRIPTION */}
                            <p className="mt-3 text-sm text-gray-600 leading-relaxed line-clamp-3">

                                {item.description}

                            </p>

                            {/* BUTTON */}
                            <div className="mt-5 flex items-center justify-between">

                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">

                                    <Trophy size={16} className="text-yellow-500" />

                                    <span>
                                        Lihat Detail
                                    </span>

                                </div>

                                <div className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center group-hover:bg-blue-600 transition">

                                    <ArrowUpRight
                                        size={18}
                                        className="text-gray-700 group-hover:text-white transition"
                                    />

                                </div>

                            </div>

                        </div>

                    </motion.a>

                ))}

            </div>
        );
    };

    return (
        <MainLayout>

            {/* HERO */}
            <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-24">

                {/* BACKGROUND BLUR */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"></div>
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-40"></div>

                <div className="relative max-w-7xl mx-auto px-6 text-center">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >

                        <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6 border border-blue-100">

                            <Trophy size={16} />

                            Dokumentasi Prestasi Sekolah

                        </p>

                        <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">

                            Prestasi
                            <span className="text-blue-600"> SMA Negeri 1 Seririt</span>

                        </h1>

                        <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-relaxed text-base md:text-lg">

                            Kumpulan pencapaian, penghargaan, dan prestasi terbaik
                            yang berhasil diraih oleh siswa maupun sekolah dalam
                            berbagai kompetisi akademik dan non akademik.

                        </p>

                    </motion.div>

                </div>

            </section>

            {/* NASIONAL */}
            <section className="py-20 bg-slate-50">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="flex items-center gap-4 mb-10">

                        <div className="w-2 h-14 rounded-full bg-red-500"></div>

                        <div>

                            <h2 className="text-3xl font-black text-slate-900">
                                Prestasi Nasional
                            </h2>

                            <p className="text-gray-500 mt-1">
                                Prestasi tingkat nasional yang mengharumkan nama sekolah.
                            </p>

                        </div>

                    </div>

                    {renderPrestasi(nasional, "red")}

                </div>

            </section>

            {/* PROVINSI */}
            <section className="py-20 bg-white">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="flex items-center gap-4 mb-10">

                        <div className="w-2 h-14 rounded-full bg-blue-500"></div>

                        <div>

                            <h2 className="text-3xl font-black text-slate-900">
                                Prestasi Provinsi
                            </h2>

                            <p className="text-gray-500 mt-1">
                                Prestasi siswa dalam berbagai kompetisi tingkat provinsi.
                            </p>

                        </div>

                    </div>

                    {renderPrestasi(provinsi, "blue")}

                </div>

            </section>

            {/* KABUPATEN */}
            <section className="py-20 bg-slate-50">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="flex items-center gap-4 mb-10">

                        <div className="w-2 h-14 rounded-full bg-green-500"></div>

                        <div>

                            <h2 className="text-3xl font-black text-slate-900">
                                Prestasi Kabupaten
                            </h2>

                            <p className="text-gray-500 mt-1">
                                Prestasi dan pencapaian siswa tingkat kabupaten.
                            </p>

                        </div>

                    </div>

                    {renderPrestasi(kabupaten, "green")}

                </div>

            </section>

        </MainLayout>
    );
}