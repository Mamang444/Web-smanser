import MainLayout from "@/Layouts/MainLayout";
import { motion } from "framer-motion";
import { School, Flag, Building2, Trophy } from "lucide-react";

export default function History() {

    const timeline = [
        {
            year: "1967",
            title: "Awal Berdiri",
            description:
                "SMA Negeri 1 Seririt didirikan sebagai filial SMA Negeri 1 Singaraja untuk memenuhi kebutuhan pendidikan di wilayah Buleleng Barat.",
            icon: School,
        },
        {
            year: "1974",
            title: "Peresmian Sekolah Mandiri",
            description:
                "Status sekolah resmi ditetapkan melalui SK No. 0270/O/1974 tanggal 7 Desember 1974.",
            icon: Flag,
        },
        {
            year: "1975",
            title: "Menjadi SMA Negeri 1 Seririt",
            description:
                "Mulai tanggal 1 Januari 1975, SMA Negeri 1 Seririt resmi berdiri sebagai sekolah mandiri.",
            icon: Building2,
        },
        {
            year: "Sekarang",
            title: "Terus Berkembang",
            description:
                "SMA Negeri 1 Seririt terus berkembang menjadi sekolah unggulan dengan sarana, prestasi, dan kerja sama yang semakin maju.",
            icon: Trophy,
        },
    ];

    return (
        <MainLayout>

            {/* HERO */}
            <section className="relative py-32 overflow-hidden bg-gradient-to-b from-slate-50 to-white">

                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30" />
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-30" />

                <div className="max-w-5xl mx-auto px-6 text-center relative z-10">

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="
                        inline-flex items-center
                        px-6 py-3
                        rounded-full
                        bg-blue-50
                        border border-blue-100
                        text-blue-700
                        font-semibold
                        text-sm
                        mb-6
                        shadow-sm
                        "
                    >
                        Profil Sekolah
                    </motion.p>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="text-5xl md:text-6xl font-extrabold text-slate-900"
                    >
                        Sejarah Sekolah
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                        className="mt-6 text-slate-600 text-lg max-w-2xl mx-auto leading-relaxed"
                    >
                        Perjalanan SMA Negeri 1 Seririt dari masa ke masa
                        dalam membangun pendidikan berkualitas di wilayah
                        Buleleng Barat.
                    </motion.p>

                </div>

            </section>

            {/* TIMELINE */}
            <section className="py-24 bg-white">

                <div className="max-w-5xl mx-auto px-6 relative">

                    {/* garis timeline */}
                    <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-[2px] bg-blue-100" />

                    <div className="space-y-20">

                        {timeline.map((item, i) => {

                            const Icon = item.icon;

                            return (

                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 60 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6 }}
                                    viewport={{ once: true }}
                                    className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                        }`}
                                >

                                    {/* DOT */}
                                    <div className="absolute left-6 md:left-1/2 -translate-x-1/2 z-10">

                                        <div className="w-14 h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-lg">

                                            <Icon size={28} />

                                        </div>

                                    </div>

                                    {/* CONTENT */}
                                    <div className="md:w-1/2 pl-20 md:pl-0">

                                        <div className="bg-white border border-slate-200 rounded-3xl p-8 shadow-sm hover:shadow-xl transition-all duration-500 hover:-translate-y-2">

                                            <span className="inline-block px-4 py-1 rounded-full bg-blue-50 text-blue-600 text-sm font-semibold mb-4">
                                                {item.year}
                                            </span>

                                            <h3 className="text-2xl font-bold text-slate-900 mb-4">
                                                {item.title}
                                            </h3>

                                            <p className="text-slate-600 leading-relaxed">
                                                {item.description}
                                            </p>

                                        </div>

                                    </div>

                                </motion.div>

                            );

                        })}

                    </div>

                </div>

            </section>

        </MainLayout>
    );
}