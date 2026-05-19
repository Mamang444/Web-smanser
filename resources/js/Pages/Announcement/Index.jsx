import { Link } from "@inertiajs/react";
import { motion } from "framer-motion";
import MainLayout from "@/Layouts/MainLayout";

export default function Index({ pengumuman }) {

    return (
        <MainLayout>

            <section className="min-h-screen bg-slate-50 py-20 overflow-hidden">

                {/* BACKGROUND BLUR */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
                <div className="absolute right-0 top-40 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-30"></div>

                <div className="relative max-w-6xl mx-auto px-6">

                    {/* ================= HEADER ================= */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-16 text-center"
                    >

                        <p className="inline-block px-4 py-2 rounded-full bg-blue-50 border border-blue-100 text-blue-700 font-semibold text-sm mb-5">
                            Informasi Akademik
                        </p>

                        <h1 className="text-5xl md:text-6xl font-black text-slate-900 leading-tight">
                            Pengumuman Sekolah
                        </h1>

                        <p className="text-gray-500 mt-5 max-w-2xl mx-auto leading-relaxed text-lg">
                            Informasi resmi terkini untuk siswa, guru,
                            dan wali murid SMA Negeri 1 Seririt.
                        </p>

                    </motion.div>

                    {/* ================= LIST ================= */}
                    <div className="space-y-6">

                        {pengumuman.data.map((item, index) => {

                            const date = new Date(item.created_at);
                            const day = date.getDate();
                            const month = date.toLocaleString("id-ID", {
                                month: "short"
                            }).toUpperCase();

                            return (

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
                                        href={`/pengumuman/${item.slug}`}
                                        className="group block"
                                    >

                                        <div className="flex items-center gap-5 bg-white border border-gray-100 rounded-3xl p-6 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition duration-500">

                                            {/* DATE BOX */}
                                            <div className="flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 text-blue-700 rounded-2xl px-5 py-4 min-w-[85px] shadow-sm border border-blue-100">

                                                <span className="text-2xl font-black leading-none">
                                                    {day}
                                                </span>

                                                <span className="text-xs font-bold tracking-widest mt-1">
                                                    {month}
                                                </span>

                                            </div>

                                            {/* CONTENT */}
                                            <div className="flex-1">

                                                <h3 className="font-black text-xl text-slate-900 group-hover:text-blue-700 transition duration-300 leading-snug">

                                                    {item.title}

                                                </h3>

                                                <p className="text-gray-500 text-sm mt-3 leading-relaxed line-clamp-2">

                                                    {item.content.replace(/<[^>]+>/g, "")}

                                                </p>

                                            </div>

                                            {/* ARROW */}
                                            <div className="text-gray-300 text-3xl font-light group-hover:text-blue-600 group-hover:translate-x-1 transition duration-300">
                                                →
                                            </div>

                                        </div>

                                    </Link>

                                </motion.div>

                            );
                        })}

                    </div>

                    {/* ================= PAGINATION ================= */}
                    <div className="flex justify-center mt-16 gap-3 flex-wrap">

                        {pengumuman.links.map((link, index) => (

                            link.url ? (

                                <Link
                                    key={index}
                                    href={link.url}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                    className={`px-5 py-3 rounded-2xl text-sm font-semibold transition duration-300 ${link.active
                                        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20"
                                        : "bg-white border border-gray-200 hover:bg-blue-50 hover:border-blue-200 text-gray-700"
                                        }`}
                                />

                            ) : (

                                <span
                                    key={index}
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