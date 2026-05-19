import MainLayout from "@/Layouts/MainLayout";
import { Search, GraduationCap, Briefcase, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Index({ teachers }) {

    const [search, setSearch] = useState("");

    const filtered = teachers.filter(item =>
        item.name.toLowerCase().includes(search.toLowerCase())
    );

    const guru = filtered.filter(
        item => item.type?.toLowerCase() === "guru"
    );

    const pegawai = filtered.filter(
        item => item.type?.toLowerCase() === "pegawai"
    );

    const renderCards = (data, type) => {

        if (data.length === 0) {
            return (
                <div className="bg-white border border-gray-100 rounded-3xl p-10 text-center shadow-sm">
                    <p className="text-gray-500">
                        Belum ada data.
                    </p>
                </div>
            )
        }

        return (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

                {data.map((item, index) => (

                    <motion.div
                        key={item.id}
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{
                            duration: 0.5,
                            delay: index * 0.06
                        }}
                        viewport={{ once: true }}
                        whileHover={{ y: -8 }}
                        className="group bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition duration-500"
                    >

                        {/* IMAGE */}
                        <div className="relative overflow-hidden">

                            <img
                                src={`/storage/${item.photo}`}
                                className="w-full h-72 object-cover group-hover:scale-110 transition duration-700"
                            />

                            {/* OVERLAY */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent"></div>

                            {/* TYPE */}
                            <div className="absolute top-4 left-4">

                                <span className={`
                                    px-3 py-1 rounded-full text-xs font-semibold text-white backdrop-blur-md
                                    ${type === "guru"
                                        ? "bg-blue-500/90"
                                        : "bg-emerald-500/90"}
                                `}>
                                    {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                                </span>

                            </div>

                        </div>

                        {/* CONTENT */}
                        <div className="p-5 text-center">

                            <h3 className="text-lg font-bold text-slate-900 leading-snug group-hover:text-blue-700 transition">

                                {item.name}

                            </h3>

                            <p className="text-blue-600 font-semibold mt-2 text-sm">
                                {item.position}
                            </p>

                            {item.subject && (
                                <p className="text-sm text-gray-500 mt-1">
                                    {item.subject}
                                </p>
                            )}

                            {item.description && (
                                <p className="mt-4 text-sm text-gray-600 leading-relaxed line-clamp-3">
                                    {item.description}
                                </p>
                            )}

                            {/* BUTTON */}
                            <div className="mt-5 flex items-center justify-between">

                                <div className="flex items-center gap-2 text-sm font-semibold text-gray-800">

                                    {type === "guru" ? (
                                        <GraduationCap
                                            size={16}
                                            className="text-blue-500"
                                        />
                                    ) : (
                                        <Briefcase
                                            size={16}
                                            className="text-emerald-500"
                                        />
                                    )}

                                    <span>
                                        SMA Negeri 1 Seririt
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

                    </motion.div>

                ))}

            </div>
        )
    }

    return (
        <MainLayout>

            {/* HERO */}
            <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-24">

                {/* BLUR */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-40"></div>

                <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-40"></div>

                <div className="relative max-w-7xl mx-auto px-6 text-center">

                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >

                        <p className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-blue-700 text-sm font-semibold mb-6 border border-blue-100">

                            <GraduationCap size={16} />

                            Tenaga Pendidik & Kependidikan

                        </p>

                        <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">

                            Guru &
                            <span className="text-blue-600">
                                {" "}Pegawai
                            </span>

                        </h1>

                        <p className="mt-6 text-gray-600 max-w-3xl mx-auto leading-relaxed text-base md:text-lg">

                            Tenaga pendidik dan kependidikan profesional
                            SMA Negeri 1 Seririt yang berdedikasi dalam
                            menciptakan lingkungan belajar berkualitas.

                        </p>

                    </motion.div>

                    {/* SEARCH */}
                    <div className="relative max-w-xl mx-auto mt-10">

                        <Search
                            size={18}
                            className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                        />

                        <input
                            type="text"
                            placeholder="Cari guru atau pegawai..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl pl-14 pr-5 py-4 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        />

                    </div>

                </div>

            </section>

            {/* GURU */}
            <section className="py-20 bg-slate-50">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="flex items-center gap-4 mb-10">

                        <div className="w-2 h-14 rounded-full bg-blue-500"></div>

                        <div>

                            <h2 className="text-3xl font-black text-slate-900">
                                Guru
                            </h2>

                            <p className="text-gray-500 mt-1">
                                Tenaga pendidik profesional SMA Negeri 1 Seririt.
                            </p>

                        </div>

                    </div>

                    {renderCards(guru, "guru")}

                </div>

            </section>

            {/* PEGAWAI */}
            <section className="py-20 bg-white">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="flex items-center gap-4 mb-10">

                        <div className="w-2 h-14 rounded-full bg-emerald-500"></div>

                        <div>

                            <h2 className="text-3xl font-black text-slate-900">
                                Pegawai
                            </h2>

                            <p className="text-gray-500 mt-1">
                                Tenaga kependidikan dan staf pendukung sekolah.
                            </p>

                        </div>

                    </div>

                    {renderCards(pegawai, "pegawai")}

                </div>

            </section>

        </MainLayout>
    );
} 