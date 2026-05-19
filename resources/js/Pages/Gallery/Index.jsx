import MainLayout from "@/Layouts/MainLayout";
import { useState } from "react";
import { Camera, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function Gallery({ galleries = [] }) {

    const [selectedImage, setSelectedImage] = useState(null);

    return (
        <MainLayout>

            {/* ================= HERO ================= */}
            <section className="relative overflow-hidden bg-gradient-to-b from-gray-50 to-white py-24">

                {/* BACKGROUND DECOR */}
                <div className="absolute top-0 left-0 w-72 h-72 bg-blue-100 rounded-full blur-3xl opacity-30"></div>
                <div className="absolute bottom-0 right-0 w-72 h-72 bg-indigo-100 rounded-full blur-3xl opacity-30"></div>

                <div className="relative max-w-7xl mx-auto px-6 text-center">

                    <motion.div
                        initial={{ opacity: 0, y: 25 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >

                        <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-700 px-4 py-2 rounded-full text-sm font-medium mb-6 border border-blue-100">

                            <Camera size={16} />
                            Dokumentasi Sekolah

                        </div>

                        <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-6">
                            Galeri Sekolah
                        </h1>

                        <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed text-lg">
                            Kumpulan dokumentasi kegiatan, prestasi, dan berbagai
                            momen berharga di SMA Negeri 1 Seririt.
                        </p>

                    </motion.div>

                </div>

            </section>

            {/* ================= GALLERY GRID ================= */}
            <section className="bg-white pb-24">

                <div className="max-w-7xl mx-auto px-6">

                    {galleries.length === 0 ? (

                        <div className="bg-gray-50 border border-dashed border-gray-200 rounded-3xl py-20 text-center">

                            <div className="w-20 h-20 mx-auto rounded-full bg-white shadow-sm flex items-center justify-center mb-5">

                                <ImageIcon size={34} className="text-gray-400" />

                            </div>

                            <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                Belum Ada Galeri
                            </h3>

                            <p className="text-gray-500">
                                Dokumentasi sekolah akan tampil di halaman ini.
                            </p>

                        </div>

                    ) : (

                        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

                            {galleries.map((item, index) => (

                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{
                                        duration: 0.5,
                                        delay: index * 0.05
                                    }}
                                    viewport={{ once: true }}
                                    onClick={() => setSelectedImage(`/storage/${item.image}`)}
                                    className="group cursor-pointer"
                                >

                                    <div className="relative overflow-hidden rounded-3xl bg-gray-100 shadow-sm hover:shadow-2xl transition duration-500">

                                        {/* IMAGE */}
                                        <img
                                            src={`/storage/${item.image}`}
                                            className="w-full h-72 object-cover transition duration-700 group-hover:scale-110"
                                        />

                                        {/* OVERLAY */}
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition duration-500"></div>

                                        {/* CONTENT */}
                                        <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition duration-500">

                                            <div className="backdrop-blur-md bg-white/10 border border-white/10 rounded-2xl p-4">

                                                <p className="text-white font-semibold text-sm line-clamp-2">
                                                    {item.title || "Dokumentasi Sekolah"}
                                                </p>

                                                <p className="text-gray-200 text-xs mt-1">
                                                    Klik untuk melihat ukuran penuh
                                                </p>

                                            </div>

                                        </div>

                                    </div>

                                </motion.div>

                            ))}

                        </div>

                    )}

                </div>

            </section>

            {/* ================= IMAGE PREVIEW ================= */}
            {selectedImage && (

                <div
                    onClick={() => setSelectedImage(null)}
                    className="fixed inset-0 bg-black/95 z-[9999] flex items-center justify-center p-5 backdrop-blur-sm"
                >

                    {/* CLOSE BUTTON */}
                    <button
                        className="absolute top-6 right-6 text-white text-4xl hover:opacity-70 transition"
                    >
                        ×
                    </button>

                    {/* IMAGE */}
                    <img
                        src={selectedImage}
                        className="max-w-full max-h-full rounded-2xl shadow-2xl"
                    />

                </div>

            )}

        </MainLayout>
    );
}