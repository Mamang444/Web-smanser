import MainLayout from "@/Layouts/MainLayout";
import { motion } from "framer-motion";

export default function Profile() {

    const fadeUp = {
        initial: { opacity: 0, y: 40 },
        whileInView: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    };

    return (
        <MainLayout>

            {/* HERO PREMIUM */}
            <section className="relative h-[60vh] flex items-center justify-center text-white">

                <img
                    src="/images/school.png"
                    className="absolute w-full h-full object-cover"
                />

                <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-600/60"></div>

                <div className="relative text-center z-10">
                    <h1 className="text-4xl font-bold mb-3">
                        Profil Sekolah
                    </h1>
                    <p className="text-blue-100">
                        Membangun Generasi Unggul & Berkarakter
                    </p>
                </div>

            </section>

            {/* KEPALA SEKOLAH */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">

                    {/* ✅ KOLOM KIRI (FOTO) */}
                    <div className="flex justify-center">
                        <motion.img
                            {...fadeUp}
                            src="/images/kepsek.jpeg"
                            className="w-64 h-64 object-cover rounded-full border-4 border-gray-100 shadow-lg"
                        />
                    </div>

                    {/* KOLOM KANAN */}
                    <motion.div {...fadeUp}>
                        <h2 className="text-2xl font-bold mb-4">
                            Sambutan Kepala Sekolah
                        </h2>

                        <p className="text-gray-600 leading-relaxed">
                            Kami percaya bahwa pendidikan bukan hanya tentang ilmu,
                            tetapi juga tentang membentuk karakter dan masa depan.
                            Sekolah ini hadir untuk mencetak generasi yang siap bersaing
                            di tingkat global.
                        </p>

                        <p className="mt-4 font-semibold">
                            — Kepala Sekolah
                        </p>
                    </motion.div>

                </div>
            </section>

            {/* TIMELINE SEJARAH */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-5xl mx-auto px-6">

                    <h2 className="text-2xl font-bold text-center mb-10">
                        Perjalanan Sekolah
                    </h2>

                    <div className="space-y-8">

                        {[
                            { year: "1990", text: "Sekolah didirikan" },
                            { year: "2005", text: "Menjadi sekolah unggulan daerah" },
                            { year: "2015", text: "Meraih berbagai prestasi nasional" },
                            { year: "2023", text: "Transformasi digital sekolah" },
                        ].map((item, i) => (

                            <motion.div
                                key={i}
                                {...fadeUp}
                                className="flex items-start gap-4"
                            >
                                <div className="w-20 font-bold text-blue-600">
                                    {item.year}
                                </div>

                                <div className="bg-white p-4 rounded-xl shadow flex-1">
                                    {item.text}
                                </div>
                            </motion.div>

                        ))}

                    </div>

                </div>
            </section>

            {/* VISI MISI */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">

                    <motion.div {...fadeUp} className="bg-blue-50 p-8 rounded-2xl shadow">
                        <h3 className="text-xl font-bold text-blue-600 mb-4">
                            Visi
                        </h3>
                        <p>
                            Menjadi institusi pendidikan unggul yang menghasilkan
                            generasi berkarakter dan berprestasi.
                        </p>
                    </motion.div>

                    <motion.div {...fadeUp} className="bg-green-50 p-8 rounded-2xl shadow">
                        <h3 className="text-xl font-bold text-green-600 mb-4">
                            Misi
                        </h3>
                        <ul className="space-y-2">
                            <li>✔ Pendidikan berkualitas</li>
                            <li>✔ Pengembangan karakter</li>
                            <li>✔ Inovasi pembelajaran</li>
                            <li>✔ Lingkungan positif</li>
                        </ul>
                    </motion.div>

                </div>
            </section>

            {/* NILAI SEKOLAH */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6 text-center">

                    <h2 className="text-2xl font-bold mb-10">
                        Nilai-Nilai Kami
                    </h2>

                    <div className="grid md:grid-cols-4 gap-6">

                        {["Integritas", "Disiplin", "Inovasi", "Kolaborasi"].map((item, i) => (
                            <motion.div
                                key={i}
                                {...fadeUp}
                                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
                            >
                                {item}
                            </motion.div>
                        ))}

                    </div>

                </div>
            </section>

            {/* VIDEO */}
            <section className="py-20 bg-white">
                <div className="max-w-5xl mx-auto px-6 text-center">

                    <h2 className="text-2xl font-bold mb-6">
                        Video Profil
                    </h2>

                    <div className="aspect-video rounded-2xl overflow-hidden shadow-xl">
                        <iframe
                            className="w-full h-full"
                            src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                            allowFullScreen
                        ></iframe>
                    </div>

                </div>
            </section>

            {/* CTA PREMIUM */}
            <section className="py-20 bg-blue-600 text-white text-center">
                <h2 className="text-3xl font-bold mb-4">
                    Bergabung Bersama Kami
                </h2>

                <p className="mb-6 text-blue-100">
                    Wujudkan masa depan terbaik bersama sekolah kami
                </p>

                <button className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
                    Daftar Sekarang
                </button>
            </section>

        </MainLayout>
    );
}