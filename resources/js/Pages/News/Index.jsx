import MainLayout from "@/Layouts/MainLayout";
import { Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import { CalendarDays, ArrowRight, Search } from "lucide-react";
import { useState } from "react";

export default function Index({ featuredNews, news }) {

    const [search, setSearch] = useState("");

    function formatDate(dateString) {
        return new Date(dateString).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });
    }

    const filteredNews = news.data.filter(item =>
        item.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <MainLayout>

            <section className="bg-gradient-to-b from-slate-50 to-white py-20 min-h-screen overflow-hidden">

                {/* BACKGROUND BLUR */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
                <div className="absolute right-0 top-40 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-30"></div>

                <div className="relative max-w-7xl mx-auto px-6">

                    {/* ================= HEADER ================= */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-center mb-16"
                    >

                        <p className="inline-block px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-semibold text-sm mb-5">
                            Portal Informasi Sekolah
                        </p>

                        <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
                            Berita
                            <span className="text-blue-600"> Sekolah</span>
                        </h1>

                        <p className="text-gray-600 mt-6 max-w-2xl mx-auto leading-relaxed text-lg">
                            Informasi terbaru mengenai kegiatan sekolah,
                            prestasi siswa, program pendidikan,
                            dan perkembangan terkini SMA Negeri 1 Seririt.
                        </p>

                    </motion.div>

                    {/* ================= SEARCH ================= */}
                    <div className="max-w-xl mx-auto mb-14">

                        <div className="relative">

                            <Search
                                size={18}
                                className="absolute left-5 top-1/2 -translate-y-1/2 text-gray-400"
                            />

                            <input
                                type="text"
                                placeholder="Cari berita sekolah..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="
                w-full
                bg-white/80 backdrop-blur-md
                border border-gray-200
                rounded-2xl
                pl-14 pr-5 py-4
                shadow-sm
                focus:outline-none
                focus:ring-2
                focus:ring-blue-500
                transition
            "
                            />

                        </div>

                    </div>

                    {/* ================= FEATURED NEWS ================= */}
                    {featuredNews && (

                        <motion.div
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7 }}
                        >

                            <Link
                                href={`/news/${featuredNews.slug}`}
                                className="grid lg:grid-cols-2 bg-white rounded-[2rem] overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl transition duration-500 mb-16 group"
                            >

                                {/* LEFT IMAGE */}
                                <div className="overflow-hidden h-[450px] bg-gray-100 relative">

                                    <img
                                        src={`/storage/${featuredNews.image}`}
                                        className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                                    />

                                    {/* OVERLAY */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

                                </div>

                                {/* RIGHT CONTENT */}
                                <div className="p-8 md:p-12 flex flex-col justify-center">

                                    <div className="flex items-center gap-4 mb-6 flex-wrap">

                                        <span className="bg-blue-100 text-blue-700 text-xs px-4 py-2 rounded-full font-bold tracking-wide">
                                            Berita Utama
                                        </span>

                                        <div className="flex items-center gap-2 text-sm text-gray-400">

                                            <CalendarDays size={15} />

                                            {formatDate(featuredNews.created_at)}

                                        </div>

                                    </div>

                                    <h2 className="text-3xl md:text-5xl font-black leading-tight text-[#001b5e] group-hover:text-blue-700 transition duration-300">

                                        {featuredNews.title}

                                    </h2>

                                    <p className="text-gray-600 leading-relaxed mt-7 line-clamp-4 text-base md:text-lg">

                                        {featuredNews.content}

                                    </p>

                                    <div className="mt-10">

                                        <div className="inline-flex items-center gap-3 bg-[#001b5e] text-white px-7 py-4 rounded-full text-sm font-semibold hover:bg-blue-700 transition duration-300 shadow-lg shadow-blue-900/10">

                                            Baca Selengkapnya

                                            <ArrowRight size={18} />

                                        </div>

                                    </div>

                                </div>

                            </Link>

                        </motion.div>

                    )}

                    {/* ================= OTHER NEWS ================= */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-7">

                        {filteredNews.map((item, index) => (

                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: index * 0.05
                                }}
                                viewport={{ once: true }}
                            >

                                <Link
                                    href={`/news/${item.slug}`}
                                    className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-2xl hover:-translate-y-2 transition duration-500 group block h-full"
                                >

                                    {/* IMAGE */}
                                    <div className="overflow-hidden relative">

                                        <img
                                            src={`/storage/${item.image}`}
                                            className="w-full h-56 object-cover group-hover:scale-110 transition duration-700"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

                                    </div>

                                    {/* CONTENT */}
                                    <div className="p-6 flex flex-col">

                                        <div className="flex justify-between items-center mb-4">

                                            <span className="text-xs uppercase tracking-[0.2em] text-blue-600 font-bold">
                                                News
                                            </span>

                                            <span className="text-xs text-gray-400">
                                                {formatDate(item.created_at)}
                                            </span>

                                        </div>

                                        <h3 className="font-black text-xl leading-snug text-[#001b5e] group-hover:text-blue-700 transition line-clamp-2">

                                            {item.title}

                                        </h3>

                                        <p className="text-gray-500 text-sm mt-4 leading-relaxed line-clamp-3">

                                            {item.content}

                                        </p>

                                        <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-blue-700">

                                            Baca Detail

                                            <ArrowRight
                                                size={16}
                                                className="group-hover:translate-x-1 transition"
                                            />

                                        </div>

                                    </div>

                                </Link>

                            </motion.div>

                        ))}

                    </div>

                    {/* ================= PAGINATION ================= */}
                    <div className="flex justify-center mt-16 gap-3 flex-wrap">

                        {news.links.map((link, i) => (

                            link.url ? (

                                <Link
                                    key={i}
                                    href={link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-5 py-3 rounded-2xl text-sm font-semibold transition duration-300 ${link.active
                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                                        : "bg-white border border-gray-200 hover:bg-blue-50 hover:border-blue-200 text-gray-700"
                                        }`}
                                />

                            ) : (

                                <span
                                    key={i}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className="px-5 py-3 rounded-2xl text-sm bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                                />

                            )

                        ))}

                    </div>

                </div>

            </section>

        </MainLayout>
    );
}