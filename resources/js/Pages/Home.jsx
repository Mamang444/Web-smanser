import MainLayout from "@/Layouts/MainLayout";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import { useEffect, useState } from "react";
import { Link } from "@inertiajs/react";
import { CalendarDays } from "lucide-react";
import FAQSection from "@/Components/FAQSection";

import "swiper/css";
import "swiper/css/pagination";

export default function Home({ news = [], announcements = [] }) {

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        setTimeout(() => {
            setLoading(false);
        }, 1500);
    }, []);

    if (loading) {
        return (
            <motion.div
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                transition={{ duration: 0.8, delay: 1 }}
                className="h-screen flex items-center justify-center bg-white"
            >
                <div className="text-center">

                    <img
                        src="images/Logo.png"
                        className="w-20 mx-auto mb-5"
                    />

                    <h1 className="text-2xl font-bold text-gray-900 mb-5">
                        SMA Negeri 1 Seririt
                    </h1>

                    <div className="w-10 h-10 border-4 border-gray-200 border-t-blue-700 rounded-full animate-spin mx-auto"></div>

                </div>
            </motion.div>
        );
    }

    return (
        <MainLayout>

            {/* ================= HERO ================= */}
            <section className="relative overflow-hidden bg-gradient-to-br from-slate-50 via-white to-slate-100 w-full">

                <div className="max-w-7xl mx-auto py-14 md:py-24 px-5 md:px-6 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center overflow-hidden">

                    {/* TEXT */}
                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full"
                    >

                        <motion.span
                            animate={{ y: [0, -5, 0] }}
                            transition={{
                                duration: 2.5,
                                repeat: Infinity
                            }}
                            className="inline-block mb-4 px-4 py-1.5 text-xs md:text-sm bg-white border shadow-sm rounded-full text-gray-700"
                        >
                            Sekolah Berbasis Pendidikan
                        </motion.span>

                        <motion.h1
                            variants={{
                                hidden: { opacity: 0, y: 30 },
                                visible: { opacity: 1, y: 0 }
                            }}
                            className="font-poppins text-3xl sm:text-4xl md:text-5xl font-extrabold leading-tight text-gray-900"
                        >
                            SMA Negeri 1 Seririt
                        </motion.h1>

                        <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-gray-600 max-w-full md:max-w-xl break-words">
                            SMA Negeri 1 Seririt berkomitmen menyambungkan
                            minat, bakat, dan cita-cita murid untuk masa depan
                            yang unggul dan berdaya saing.
                        </p>

                    </motion.div>

                    {/* SWIPER */}
                    <motion.div
                        initial={{ opacity: 0, x: 80 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full overflow-hidden"
                    >

                        <Swiper
                            modules={[Autoplay, Pagination]}
                            autoplay={{
                                delay: 3000,
                                disableOnInteraction: false
                            }}
                            pagination={{ clickable: true }}
                            loop={true}
                            speed={800}
                            className="w-full rounded-2xl md:rounded-[28px] overflow-hidden shadow-2xl"
                        >

                            {[
                                "https://images.unsplash.com/photo-1588072432836-e10032774350?w=1200",
                                "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=1200",
                                "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=1200"
                            ].map((img, i) => (

                                <SwiperSlide key={i}>

                                    <div className="relative group">

                                        <img
                                            src={img}
                                            className="w-full h-[220px] sm:h-[300px] md:h-[450px] object-cover transition duration-700 group-hover:scale-105 block"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent"></div>

                                    </div>

                                </SwiperSlide>

                            ))}

                        </Swiper>

                    </motion.div>

                </div>

            </section>

            {/* ================= VIDEO SECTION ================= */}
            <section className="relative h-[340px] overflow-hidden">

                <video
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="/videos/hero.mp4" type="video/mp4" />
                </video>

                <div className="absolute inset-0 bg-black/65"></div>

                <div className="relative z-10 h-full flex items-center justify-center text-center px-6">

                    <div className="max-w-4xl text-white">

                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">
                            Mewujudkan Sekolah yang
                            <span className="block text-blue-300">
                                Cerdas & Kompetitif
                            </span>
                        </h2>

                        <p className="mt-5 text-gray-200 leading-relaxed text-base md:text-lg">
                            Bersama SMA Negeri 1 Seririt, menciptakan generasi
                            unggul yang berkarakter, berprestasi, dan siap
                            menghadapi tantangan masa depan.
                        </p>

                    </div>

                </div>

            </section>

            {/* ================= KEPSEK ================= */}
            <section className="py-24 bg-slate-50">

                <div className="max-w-6xl mx-auto px-6">

                    <div className="bg-white rounded-[32px] shadow-xl border border-gray-100 p-10 md:p-14 grid md:grid-cols-2 gap-12 items-center">

                        {/* FOTO */}
                        <div className="flex justify-center">

                            <div className="w-72 h-72 rounded-full overflow-hidden border-[8px] border-slate-100 shadow-xl">

                                <img
                                    src="/images/kepsek.jpeg"
                                    className="w-full h-full object-cover"
                                />

                            </div>

                        </div>

                        {/* TEXT */}
                        <div>

                            <p className="text-sm tracking-[4px] uppercase text-blue-600 font-semibold mb-3">
                                Sambutan Kepala Sekolah
                            </p>

                            <h2 className="text-4xl font-bold text-gray-900 mb-6">
                                Putu Wiswayana, S.Pd, M.Pd
                            </h2>

                            <div className="border-l-4 border-blue-600 pl-5 text-gray-600 italic leading-relaxed">
                                Dengan menghatarkan rasa syukur yang mendalam
                                ke hadapan Tuhan Yang Maha Esa, website SMA Negeri
                                1 Seririt hadir sebagai pusat informasi sekolah
                                bagi masyarakat dan peserta didik.
                            </div>

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= STATISTIK ================= */}
            {/* <section className="py-20 bg-[#020617] text-white">

                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center px-6">

                    {[
                        { value: 1200, label: "Siswa" },
                        { value: 80, label: "Guru" },
                        { value: 40, label: "Mitra Industri" },
                    ].map((item, i) => (

                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            viewport={{ once: true }}
                        >

                            <h3 className="text-5xl font-extrabold mb-3">
                                <CountUp end={item.value} duration={2} />+
                            </h3>

                            <p className="text-gray-400 uppercase tracking-widest text-sm">
                                {item.label}
                            </p>

                        </motion.div>

                    ))}

                </div>

            </section> */}

            {/* ================= BERITA ================= */}
            <section className="py-24 bg-slate-50">

                <div className="max-w-7xl mx-auto px-6">

                    <div className=" mb-14">

                        <p className="text-blue-600 font-semibold mb-3">
                            Informasi Terkini
                        </p>

                        <h2 className="text-4xl font-bold text-gray-900">
                            Berita Sekolah
                        </h2>

                    </div>

                    <div className="grid md:grid-cols-3 gap-8">

                        {news.slice(0, 6).map((item) => (

                            <motion.div
                                whileHover={{ y: -8 }}
                                transition={{ duration: 0.3 }}
                                key={item.id}
                            >

                                <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-gray-100 transition duration-300 h-full flex flex-col group">

                                    {item.image && (

                                        <div className="overflow-hidden">

                                            <img
                                                src={`/storage/${item.image}`}
                                                className="w-full h-56 object-cover transition duration-700 group-hover:scale-105"
                                            />

                                        </div>

                                    )}

                                    <div className="p-6 flex flex-col flex-1">

                                        <p className="text-xs text-gray-400 flex items-center gap-2 mb-4">

                                            <CalendarDays size={14} />

                                            {new Date(item.created_at).toLocaleDateString("id-ID", {
                                                day: "numeric",
                                                month: "short",
                                                year: "numeric"
                                            })}

                                        </p>

                                        <h3 className="font-bold text-xl text-gray-900 line-clamp-2 group-hover:text-blue-700 transition">
                                            {item.title}
                                        </h3>

                                        <p className="text-gray-500 mt-4 leading-relaxed text-sm line-clamp-3 flex-1">
                                            {item.content}
                                        </p>

                                        <a
                                            href={`/news/${item.slug}`}
                                            className="inline-flex items-center gap-2 mt-6 text-blue-600 font-semibold hover:gap-3 transition-all"
                                        >
                                            Baca Selengkapnya →
                                        </a>

                                    </div>

                                </div>

                            </motion.div>

                        ))}

                    </div>

                </div>

            </section>

            {/* ================= PENGUMUMAN ================= */}
            <section className="bg-slate-100 py-24">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="grid md:grid-cols-4 gap-12">

                        {/* LEFT */}
                        <div>

                            <div className="bg-white shadow-md rounded-2xl p-3 inline-block mb-5">

                                <img
                                    src="images/bell.png"
                                    className="w-10 h-10"
                                />

                            </div>

                            <p className="uppercase tracking-widest text-sm text-blue-600 font-semibold">
                                Agenda
                            </p>

                            <h2 className="text-4xl font-bold mt-4 text-gray-900">
                                Pengumuman
                            </h2>

                            <p className="text-gray-500 mt-5 leading-relaxed">
                                Pantau informasi penting dan agenda terbaru sekolah.
                            </p>

                            <Link
                                href="/pengumuman"
                                className="inline-flex items-center mt-7 px-5 py-3 bg-blue-600 text-white rounded-2xl hover:bg-blue-700 transition shadow-lg"
                            >
                                Arsip Pengumuman →
                            </Link>

                        </div>

                        {/* RIGHT */}
                        <div className="md:col-span-3 space-y-5">

                            {announcements.map((item) => {

                                const date = new Date(item.published_at);
                                const day = date.getDate();
                                const month = date.toLocaleString('id-ID', {
                                    month: 'short'
                                });

                                return (

                                    <motion.div
                                        key={item.id}
                                        whileHover={{ y: -3 }}
                                        transition={{ duration: 0.2 }}
                                    >

                                        <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition flex gap-5 items-start border border-gray-100">

                                            <div className="bg-blue-50 text-blue-700 rounded-xl px-4 py-3 text-center min-w-[70px]">

                                                <p className="text-2xl font-bold">
                                                    {day}
                                                </p>

                                                <p className="uppercase text-xs">
                                                    {month}
                                                </p>

                                            </div>

                                            <div className="flex-1">

                                                <Link href={`/pengumuman/${item.slug}`}>

                                                    <h3 className="font-bold text-lg hover:text-blue-600 transition">
                                                        {item.title}
                                                    </h3>

                                                </Link>

                                                <p className="text-gray-500 text-sm mt-2 line-clamp-2">
                                                    {item.content}
                                                </p>

                                            </div>

                                            <div className="text-2xl text-gray-300">
                                                →
                                            </div>

                                        </div>

                                    </motion.div>

                                );
                            })}

                        </div>

                    </div>

                </div>

            </section>

            {/* ================= MITRA KERJA ================= */}
            <section className="py-20  overflow-hidden">

                <div className="max-w-7xl mx-auto px-6 mb-12 text-center">

                    <motion.div
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        viewport={{ once: true }}
                    >

                        <h2 className="text-4xl md:text-5xl font-extrabold text-black">
                            Mitra Kerja
                        </h2>

                        <p className="text-gray-400 mt-4 max-w-2xl mx-auto">
                            Bekerja sama dengan berbagai perusahaan dan industri
                            untuk mendukung pembelajaran serta pengembangan siswa.
                        </p>

                    </motion.div>

                </div>

                {/* Logo Slider */}
                <div className="max-w-7xl mx-auto px-6 overflow-hidden">

                    <div className="relative w-full">

                        <div className="flex w-max animate-marquee gap-16 items-center">

                            {[
                                "/images/BNNK.jpg",
                                "/images/BPD.png",
                                "/images/undiksha.png",
                                "/images/OTC.jpg",
                                "/images/polsek.png",
                                "/images/puskesmas.png",

                                // duplicate agar looping smooth
                                "/images/BNNK.jpg",
                                "/images/BPD.png",
                                "/images/undiksha.png",
                                "/images/OTC.jpg",
                                "/images/polsek.png",
                                "/images/puskesmas.png",
                            ].map((logo, i) => (

                                <div
                                    key={i}
                                    className="w-[220px] h-[120px] flex items-center justify-center
                    bg-white/5 border border-white/10 rounded-2xl
                    backdrop-blur-sm hover:bg-white/10 transition-all duration-300
                    flex-shrink-0"
                                >

                                    <img
                                        src={logo}
                                        alt="Logo Mitra"
                                        className="max-w-[150px] max-h-[80px] object-contain
                        grayscale hover:grayscale-0 transition duration-300"
                                    />

                                </div>

                            ))}

                        </div>

                    </div>

                </div>

            </section>

            <FAQSection />

        </MainLayout>
    );
}