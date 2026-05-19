import { useState } from "react";
import { useForm, Link } from "@inertiajs/react";
import { ArrowLeft } from "lucide-react";

export default function Dashboard({
    news = [],
    announcements = [],
    galleries = [],
    prestasis = [],
    teachers = []
}) {

    const [tab, setTab] = useState("news");

    // ================= NEWS =================
    const { data, setData, post, reset } = useForm({
        title: "",
        content: "",
        image: null
    });

    // ================= ANNOUNCEMENT =================
    const announcementForm = useForm({
        title: "",
        content: "",
        image: null
    });

    // ================= GALLERY =================
    const galleryForm = useForm({
        image: null,
        title: ""
    });

    // ================= PRESTASI =================
    const prestasiForm = useForm({
        title: '',
        description: '',
        category: '',
        year: '',
        image: null
    });

    // ================= TEACHER =================
    const teacherForm = useForm({
        name: '',
        type: 'guru',
        position: '',
        subject: '',
        description: '',
        image: null
    });

    // ================= SUBMIT NEWS =================
    function submit(e) {
        e.preventDefault();

        post("/admin/news", {
            forceFormData: true,
            onSuccess: () => reset()
        });
    }

    // ================= SUBMIT ANNOUNCEMENT =================
    function submitAnnouncement(e) {
        e.preventDefault();

        announcementForm.post("/admin/announcement", {
            forceFormData: true,
            onSuccess: () => announcementForm.reset()
        });
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-100 via-gray-100 to-slate-200 flex text-gray-800">

            {/* ================= SIDEBAR ================= */}
            <aside className="w-64 bg-white/80 backdrop-blur-xl border-r border-white/40 shadow-2xl fixed h-screen z-50">

                <div className="p-6 border-b border-gray-100">
                    <h1 className="text-3xl font-black tracking-tight text-gray-900">
                        Admin Panel
                    </h1>
                </div>

                <div className="p-4 space-y-3">

                    {[
                        "news",
                        "announcement",
                        "gallery",
                        "profile",
                        "prestasi",
                        "teacher"
                    ].map((item) => (

                        <button
                            key={item}
                            onClick={() => setTab(item)}
                            className={`w-full text-left px-5 py-3.5 rounded-2xl transition-all duration-300 font-semibold text-[15px]
                            
                                ${tab === item
                                    ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-200 scale-[1.02]"
                                    : "hover:bg-white hover:shadow-md hover:scale-[1.01] text-gray-600"}
                            `}
                        >

                            {item === "news" && "Berita"}
                            {item === "announcement" && "Pengumuman"}
                            {item === "gallery" && "Galeri"}
                            {item === "profile" && "Profil"}
                            {item === "prestasi" && "Prestasi"}
                            {item === "teacher" && "Guru & Pegawai"}

                        </button>

                    ))}

                </div>

                <div className="absolute bottom-6 left-4 right-4">

                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-gray-900 to-black text-white px-4 py-3 rounded-2xl hover:scale-[1.03] transition-all duration-300 shadow-xl"
                    >
                        <ArrowLeft size={18} />
                        Dashboard
                    </Link>

                </div>

            </aside>

            {/* ================= MAIN CONTENT ================= */}
            <main className="flex-1 ml-64 p-10 animate-fadeIn">

                {/* ================= NEWS ================= */}
                {tab === "news" && (

                    <div className="grid lg:grid-cols-2 gap-8">

                        {/* FORM */}
                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40 transition-all duration-300 hover:shadow-[0_20px_60px_rgba(0,0,0,0.12)]">

                            <h2 className="text-2xl font-black tracking-tight mb-8 text-gray-900">
                                Tambah Berita
                            </h2>

                            <form
                                onSubmit={submit}
                                className="space-y-4"
                            >

                                <input
                                    type="text"
                                    placeholder="Judul"
                                    value={data.title}
                                    onChange={(e) =>
                                        setData("title", e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 text-[15px] shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <textarea
                                    placeholder="Isi berita"
                                    value={data.content}
                                    onChange={(e) =>
                                        setData("content", e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 min-h-[140px] shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <input
                                    type="file"
                                    onChange={(e) =>
                                        setData("image", e.target.files[0])
                                    }
                                />

                                <button
                                    type="submit"
                                    className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-blue-200 hover:scale-[1.03] hover:shadow-xl transition-all duration-300"
                                >
                                    Simpan
                                </button>

                            </form>

                        </div>

                        {/* TABLE */}
                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40 overflow-auto">

                            <h2 className="text-2xl font-black tracking-tight mb-8 text-gray-900">
                                Daftar Berita
                            </h2>

                            <table className="w-full border-separate border-spacing-y-2">

                                <thead className="bg-slate-100 text-gray-700">

                                    <tr>
                                        <th className="p-5 text-left">Gambar</th>
                                        <th className="p-5 text-left">Judul</th>
                                        <th className="p-5 text-left">Aksi</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {news.map((item) => (

                                        <tr
                                            key={item.id}
                                            className="bg-white hover:bg-blue-50 transition-all duration-300 shadow-sm"
                                        >

                                            <td className="p-5">

                                                {item.image && (
                                                    <img
                                                        src={`/storage/${item.image}`}
                                                        className="w-16 h-16 rounded-2xl object-cover shadow-md border border-white"
                                                    />
                                                )}

                                            </td>

                                            <td className="p-5 font-semibold">
                                                {item.title}
                                            </td>

                                            <td className="p-5">

                                                <button
                                                    onClick={() => {
                                                        if (confirm("Hapus berita?")) {
                                                            window.location.href =
                                                                `/admin/news/delete/${item.id}`;
                                                        }
                                                    }}
                                                    className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md hover:scale-[1.03] transition-all duration-300"
                                                >
                                                    Hapus
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                )}

                {/* ================= ANNOUNCEMENT ================= */}
                {tab === "announcement" && (

                    <div className="grid lg:grid-cols-2 gap-8">

                        {/* FORM */}
                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40">

                            <h2 className="text-2xl font-black tracking-tight mb-8 text-gray-900">
                                Tambah Pengumuman
                            </h2>

                            <form
                                onSubmit={submitAnnouncement}
                                className="space-y-4"
                            >

                                <input
                                    type="text"
                                    placeholder="Judul"
                                    value={announcementForm.data.title}
                                    onChange={(e) =>
                                        announcementForm.setData(
                                            "title",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <textarea
                                    placeholder="Isi pengumuman"
                                    value={announcementForm.data.content}
                                    onChange={(e) =>
                                        announcementForm.setData(
                                            "content",
                                            e.target.value
                                        )
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 min-h-[140px] shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <input
                                    type="file"
                                    onChange={(e) =>
                                        announcementForm.setData(
                                            "image",
                                            e.target.files[0]
                                        )
                                    }
                                />

                                <button
                                    type="submit"
                                    className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-green-200 hover:scale-[1.03] transition-all duration-300"
                                >
                                    Tambah Pengumuman
                                </button>

                            </form>

                        </div>

                        {/* TABLE */}
                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40 overflow-auto">

                            <h2 className="text-2xl font-black tracking-tight mb-8 text-gray-900">
                                Daftar Pengumuman
                            </h2>

                            <table className="w-full border-separate border-spacing-y-2">

                                <thead className="bg-slate-100 text-gray-700">

                                    <tr>
                                        <th className="p-5 text-left">Judul</th>
                                        <th className="p-5 text-left">Tanggal</th>
                                        <th className="p-5 text-left">Aksi</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {announcements.map((item) => (

                                        <tr
                                            key={item.id}
                                            className="bg-white hover:bg-blue-50 transition-all duration-300 shadow-sm"
                                        >

                                            <td className="p-5 font-semibold">
                                                {item.title}
                                            </td>

                                            <td className="p-5">
                                                {new Date(item.published_at).toLocaleDateString()}
                                            </td>

                                            <td className="p-5">

                                                <button
                                                    onClick={() => {
                                                        if (confirm("Hapus pengumuman?")) {
                                                            window.location.href =
                                                                `/admin/announcement/delete/${item.id}`;
                                                        }
                                                    }}
                                                    className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md hover:scale-[1.03] transition-all duration-300"
                                                >
                                                    Hapus
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                )}

                {/* ================= GALLERY ================= */}
                {tab === "gallery" && (

                    <div className="grid lg:grid-cols-2 gap-8">

                        {/* FORM */}
                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40">

                            <h2 className="text-2xl font-black tracking-tight mb-8 text-gray-900">
                                Tambah Galeri
                            </h2>

                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();

                                    galleryForm.post('/admin/gallery', {
                                        forceFormData: true,
                                        onSuccess: () => galleryForm.reset()
                                    });
                                }}
                                className="space-y-4"
                            >

                                <input
                                    type="text"
                                    placeholder="Judul"
                                    value={galleryForm.data.title}
                                    onChange={(e) =>
                                        galleryForm.setData("title", e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <input
                                    type="file"
                                    onChange={(e) =>
                                        galleryForm.setData("image", e.target.files[0])
                                    }
                                />

                                <button
                                    className="bg-gradient-to-r from-purple-600 to-fuchsia-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-purple-200 hover:scale-[1.03] transition-all duration-300"
                                >
                                    Upload
                                </button>

                            </form>

                        </div>
                    </div>

                )}

                {/* ================= PRESTASI ================= */}
                {tab === "prestasi" && (

                    <div className="grid lg:grid-cols-2 gap-8">

                        {/* FORM */}
                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40">

                            <h2 className="text-2xl font-black tracking-tight mb-8 text-gray-900">
                                Tambah Prestasi
                            </h2>

                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();

                                    prestasiForm.post('/admin/prestasi', {
                                        forceFormData: true,
                                        onSuccess: () => prestasiForm.reset()
                                    });
                                }}
                                className="space-y-4"
                            >

                                <input
                                    type="text"
                                    placeholder="Judul Prestasi"
                                    value={prestasiForm.data.title}
                                    onChange={(e) =>
                                        prestasiForm.setData('title', e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <textarea
                                    placeholder="Deskripsi"
                                    value={prestasiForm.data.description}
                                    onChange={(e) =>
                                        prestasiForm.setData('description', e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 min-h-[140px] shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <select
                                    value={prestasiForm.data.category}
                                    onChange={(e) =>
                                        prestasiForm.setData('category', e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                >
                                    <option value="">Pilih Kategori</option>
                                    <option value="nasional">Prestasi Nasional</option>
                                    <option value="provinsi">Prestasi Provinsi</option>
                                    <option value="kabupaten">Prestasi Kabupaten</option>
                                </select>

                                <input
                                    type="text"
                                    placeholder="Tahun"
                                    value={prestasiForm.data.year}
                                    onChange={(e) =>
                                        prestasiForm.setData('year', e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <input
                                    type="file"
                                    onChange={(e) =>
                                        prestasiForm.setData('image', e.target.files[0])
                                    }
                                />

                                <button
                                    type="submit"
                                    className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-blue-200 hover:scale-[1.03] hover:shadow-xl transition-all duration-300"
                                >
                                    Upload Prestasi
                                </button>

                            </form>

                        </div>

                        {/* TABLE */}
                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40 overflow-auto">

                            <h2 className="text-2xl font-black tracking-tight mb-8 text-gray-900">
                                Daftar Prestasi
                            </h2>

                            <table className="w-full border-separate border-spacing-y-2">

                                <thead className="bg-slate-100 text-gray-700">

                                    <tr>
                                        <th className="p-5 text-left">Foto</th>
                                        <th className="p-5 text-left">Judul</th>
                                        <th className="p-5 text-left">Kategori</th>
                                        <th className="p-5 text-left">Tahun</th>
                                        <th className="p-5 text-left">Aksi</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {prestasis.map((item) => (

                                        <tr
                                            key={item.id}
                                            className="bg-white hover:bg-blue-50 transition-all duration-300 shadow-sm"
                                        >

                                            <td className="p-5">

                                                <img
                                                    src={`/storage/${item.image}`}
                                                    className="w-16 h-16 rounded-2xl object-cover shadow-md border border-white"
                                                />

                                            </td>

                                            <td className="p-5 font-semibold">
                                                {item.title}
                                            </td>

                                            <td className="p-5">
                                                {item.category}
                                            </td>

                                            <td className="p-5">
                                                {item.year}
                                            </td>

                                            <td className="p-5">

                                                <button
                                                    onClick={() => {
                                                        if (confirm("Hapus prestasi?")) {
                                                            window.location.href =
                                                                `/admin/prestasi/delete/${item.id}`;
                                                        }
                                                    }}
                                                    className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md hover:scale-[1.03] transition-all duration-300"
                                                >
                                                    Hapus
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                )}

                {/* ================= TEACHER ================= */}
                {tab === "teacher" && (

                    <div className="grid lg:grid-cols-2 gap-8">

                        {/* FORM */}
                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40">

                            <h2 className="text-2xl font-black tracking-tight mb-8 text-gray-900">
                                Tambah Guru & Pegawai
                            </h2>

                            <form
                                onSubmit={(e) => {
                                    e.preventDefault();

                                    teacherForm.post('/admin/guru', {
                                        forceFormData: true,
                                        onSuccess: () => teacherForm.reset()
                                    });
                                }}
                                className="space-y-4"
                            >

                                <input
                                    type="text"
                                    placeholder="Nama Guru / Pegawai"
                                    value={teacherForm.data.name}
                                    onChange={(e) =>
                                        teacherForm.setData('name', e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <select
                                    value={teacherForm.data.type}
                                    onChange={(e) =>
                                        teacherForm.setData('type', e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                >
                                    <option value="guru">Guru</option>
                                    <option value="pegawai">Pegawai</option>
                                </select>

                                <input
                                    type="text"
                                    placeholder="Jabatan"
                                    value={teacherForm.data.position}
                                    onChange={(e) =>
                                        teacherForm.setData('position', e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <input
                                    type="text"
                                    placeholder="Mata Pelajaran"
                                    value={teacherForm.data.subject}
                                    onChange={(e) =>
                                        teacherForm.setData('subject', e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <textarea
                                    placeholder="Deskripsi Guru / Pegawai"
                                    value={teacherForm.data.description}
                                    onChange={(e) =>
                                        teacherForm.setData('description', e.target.value)
                                    }
                                    className="w-full rounded-2xl border border-gray-200 bg-white px-4 py-3.5 min-h-[140px] shadow-sm outline-none transition-all duration-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-100"
                                />

                                <input
                                    type="file"
                                    onChange={(e) =>
                                        teacherForm.setData('image', e.target.files[0])
                                    }
                                />

                                <button
                                    type="submit"
                                    className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-2xl font-semibold shadow-lg shadow-blue-200 hover:scale-[1.03] hover:shadow-xl transition-all duration-300"
                                >
                                    Simpan Guru
                                </button>

                            </form>

                        </div>

                        {/* TABLE */}
                        <div className="bg-white/80 backdrop-blur-xl p-8 rounded-3xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] border border-white/40 overflow-auto">

                            <h2 className="text-2xl font-black tracking-tight mb-8 text-gray-900">
                                Daftar Guru & Pegawai
                            </h2>

                            <table className="w-full border-separate border-spacing-y-2">

                                <thead className="bg-slate-100 text-gray-700">

                                    <tr>
                                        <th className="p-5 text-left">Foto</th>
                                        <th className="p-5 text-left">Nama</th>
                                        <th className="p-5 text-left">Jabatan</th>
                                        <th className="p-5 text-left">Mapel</th>
                                        <th className="p-5 text-left">Aksi</th>
                                    </tr>

                                </thead>

                                <tbody>

                                    {teachers.map((item) => (

                                        <tr
                                            key={item.id}
                                            className="bg-white hover:bg-blue-50 transition-all duration-300 shadow-sm"
                                        >

                                            <td className="p-5">

                                                {item.photo ? (
                                                    <img
                                                        src={`/storage/${item.photo}`}
                                                        className="w-16 h-16 rounded-2xl object-cover shadow-md border border-white"
                                                    />
                                                ) : (
                                                    <div className="w-16 h-16 rounded-2xl bg-gray-100"></div>
                                                )}

                                            </td>

                                            <td className="p-5 font-semibold">
                                                {item.name}
                                            </td>

                                            <td className="p-5">
                                                {item.position}
                                            </td>

                                            <td className="p-5">
                                                {item.subject}
                                            </td>

                                            <td className="p-5">

                                                <button
                                                    onClick={() => {
                                                        if (confirm('Hapus data ini?')) {
                                                            window.location.href =
                                                                `/admin/guru/delete/${item.id}`
                                                        }
                                                    }}
                                                    className="bg-gradient-to-r from-red-500 to-rose-600 text-white px-4 py-2 rounded-xl font-semibold shadow-md hover:scale-[1.03] transition-all duration-300"
                                                >
                                                    Hapus
                                                </button>

                                            </td>

                                        </tr>

                                    ))}

                                </tbody>

                            </table>

                        </div>

                    </div>

                )}

            </main>

        </div>
    );
}