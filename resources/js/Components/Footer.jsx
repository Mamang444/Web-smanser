export default function Footer() {
    return (
        <footer className="relative mt-24 overflow-hidden bg-[#020617] text-gray-300">

            {/* BACKGROUND EFFECT */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(59,130,246,0.08),transparent_30%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,255,255,0.03),transparent_25%)]"></div>

            <div className="relative max-w-7xl mx-auto px-6 py-20">

                <div className="grid md:grid-cols-4 gap-12">

                    {/* ================= LOGO & DESC ================= */}
                    <div>

                        <div className="flex items-center gap-4 mb-6">

                            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm flex items-center justify-center shadow-lg">

                                <img
                                    src="/images/logo.png"
                                    className="w-9"
                                />

                            </div>

                            <div>

                                <h2 className="font-bold text-lg text-white leading-tight">
                                    SMA Negeri 1 Seririt
                                </h2>

                                <p className="text-xs text-gray-500 mt-1">
                                    Official School Website
                                </p>

                            </div>

                        </div>

                        <p className="text-sm text-gray-400 leading-relaxed">
                            Portal resmi SMA Negeri 1 Seririt sebagai pusat informasi
                            sekolah, berita terbaru, prestasi siswa, dan dokumentasi kegiatan sekolah.
                        </p>

                        {/* SOCIAL */}
                        <div className="mt-7 flex items-center gap-4">

                            {/* INSTAGRAM */}
                            <a
                                href="https://instagram.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-105 transition duration-300"
                            >

                                <img
                                    src="/images/instagram.png"
                                    className="w-5"
                                />

                            </a>

                            {/* FACEBOOK */}
                            <a
                                href="https://facebook.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-105 transition duration-300"
                            >

                                <img
                                    src="/images/facebook.png"
                                    className="w-5"
                                />

                            </a>

                            {/* TIKTOK */}
                            <a
                                href="https://tiktok.com/"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-105 transition duration-300"
                            >

                                <img
                                    src="/images/tiktok.png"
                                    className="w-5"
                                />

                            </a>

                            {/* WHATSAPP */}
                            <a
                                href="https://wa.me/6236292084"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-11 h-11 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white/10 hover:scale-105 transition duration-300"
                            >

                                <img
                                    src="/images/whatsapp.png"
                                    className="w-5"
                                />

                            </a>

                        </div>

                    </div>

                    {/* ================= NAVIGASI ================= */}
                    <div>

                        <h3 className="text-white font-semibold text-lg mb-6">
                            Navigasi
                        </h3>

                        <ul className="space-y-4 text-sm">

                            <li>
                                <a
                                    href="/"
                                    className="text-gray-400 hover:text-white transition duration-300"
                                >
                                    Beranda
                                </a>
                            </li>

                            <li>
                                <a
                                    href="/profil"
                                    className="text-gray-400 hover:text-white transition duration-300"
                                >
                                    Profil
                                </a>
                            </li>

                            <li>
                                <a
                                    href="/galeri"
                                    className="text-gray-400 hover:text-white transition duration-300"
                                >
                                    Galeri
                                </a>
                            </li>

                            <li>
                                <a
                                    href="/news"
                                    className="text-gray-400 hover:text-white transition duration-300"
                                >
                                    Berita
                                </a>
                            </li>

                            <li>
                                <a
                                    href="/prestasi"
                                    className="text-gray-400 hover:text-white transition duration-300"
                                >
                                    Prestasi
                                </a>
                            </li>

                        </ul>

                    </div>

                    {/* ================= KONTAK ================= */}
                    <div>

                        <h3 className="text-white font-semibold text-lg mb-6">
                            Hubungi Kami
                        </h3>

                        <div className="space-y-5 text-sm">

                            <div className="flex gap-3">

                                <span className="text-blue-400 font-semibold">
                                    A.
                                </span>

                                <p className="text-gray-400 leading-relaxed">
                                    Jl. Diponegoro No.100, Seririt,
                                    Kabupaten Buleleng, Bali 81153
                                </p>

                            </div>

                            <div className="flex gap-3">

                                <span className="text-blue-400 font-semibold">
                                    P.
                                </span>

                                <p className="text-gray-400">
                                    +62 362 92084
                                </p>

                            </div>

                            <div className="flex gap-3">

                                <span className="text-blue-400 font-semibold">
                                    E.
                                </span>

                                <p className="text-gray-400 break-all">
                                    info@sman1seririt.sch.id
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* ================= GOOGLE MAP ================= */}
                    <div>

                        <h3 className="text-white font-semibold text-lg mb-6">
                            Lokasi Sekolah
                        </h3>

                        <a
                            href="https://maps.app.goo.gl/2f2E6a3hZ9d4r8nC8"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-xl hover:border-blue-500/50 transition duration-500"
                        >

                            <div className="relative overflow-hidden">

                                <iframe
                                    src="https://www.google.com/maps?q=SMA+Negeri+1+Seririt&output=embed"
                                    width="100%"
                                    height="230"
                                    style={{ border: 0 }}
                                    allowFullScreen=""
                                    loading="lazy"
                                    referrerPolicy="no-referrer-when-downgrade"
                                    className="grayscale-[20%] group-hover:scale-[1.02] transition duration-500"
                                ></iframe>

                                {/* OVERLAY */}
                                <div className="absolute inset-0 bg-black/10 pointer-events-none"></div>

                            </div>

                        </a>

                    </div>

                </div>

            </div>

            {/* ================= COPYRIGHT ================= */}
            <div className="relative border-t border-white/10">

                <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between gap-3">

                    <p className="text-sm text-gray-500 text-center md:text-left">
                        © 2026 SMA Negeri 1 Seririt. All rights reserved.
                    </p>

                    <p className="text-xs text-gray-600">
                        Designed for modern educational experience.
                    </p>

                </div>

            </div>

        </footer>
    )
}