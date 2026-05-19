import logo from '../../asset/Logo.png'
import { ChevronDown, Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from "@inertiajs/react";

export default function Navbar() {

    const [open, setOpen] = useState(false)
    const [profileOpen, setProfileOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)

    useEffect(() => {

        const handleScroll = () => {
            setScrolled(window.scrollY > 20)
        }

        window.addEventListener('scroll', handleScroll)

        return () => window.removeEventListener('scroll', handleScroll)

    }, [])

    return (

        <nav
            className={`sticky top-0 z-50 transition-all duration-300 border-b border-gray-100
            ${scrolled
                    ? 'bg-white/90 backdrop-blur-xl shadow-sm'
                    : 'bg-white'
                }`}
        >

            <div className="max-w-7xl mx-auto px-4 md:px-6 py-4 flex justify-between items-center">

                {/* ================= LOGO ================= */}
                <Link
                    href="/"
                    className='flex items-center gap-3 min-w-0'
                >

                    <img
                        src={logo}
                        alt="logo"
                        className="w-12 md:w-16 shrink-0"
                    />

                    <div className="leading-tight">

                        <p className="text-[10px] md:text-xs text-gray-500">
                            ᬲ᭄ᬫᬦ᭄ᬾᬕᭂᬭᬶ᭞᭑᭞ᬲᭂᬭᬶᬭᬶᬢ᭄
                        </p>

                        <h1 className="text-sm md:text-lg font-bold tracking-wide text-gray-900 whitespace-nowrap">
                            SMA NEGERI 1 SERIRIT
                        </h1>

                    </div>

                </Link>

                {/* ================= DESKTOP MENU ================= */}
                <div className="hidden lg:flex items-center gap-8 text-sm font-medium text-gray-700">

                    <NavLink href="/" title="Beranda" />
                    <NavLink href="/galeri" title="Galeri" />
                    <NavLink href="/news" title="Berita" />
                    <NavLink href="/prestasi" title="Prestasi" />

                    {/* ================= DROPDOWN ================= */}
                    <div className="relative group">

                        <button className="flex items-center gap-1 hover:text-blue-600 transition">
                            Profil
                            <ChevronDown size={16} />
                        </button>

                        <div className="
                            absolute left-0 top-10 w-72
                            bg-white rounded-2xl shadow-2xl border border-gray-100
                            opacity-0 invisible translate-y-3
                            group-hover:opacity-100
                            group-hover:visible
                            group-hover:translate-y-0
                            transition-all duration-300
                        ">

                            <div className="py-3">

                                <DropdownItem title="Sejarah" href="/profil/history" />
                                <DropdownItem title="Visi dan Misi" href="/profil/visi-misi" />
                                <DropdownItem title="Logo dan Mars" href="/profil/logo-mars" />
                                <DropdownItem title="Guru dan Pegawai" href="/profil/guru" />
                                <DropdownItem title="Program Inovatif" href="/profil/program" />
                                <DropdownItem title="Alumni" href="/profil/alumni" />
                                <DropdownItem title="Sarana dan Prasarana" href="/profil/sarana" />

                            </div>

                        </div>

                    </div>

                    {/* LOGIN BUTTON */}
                    {/* <a
                        href="/login"
                        className="bg-blue-600 text-white px-5 py-2 rounded-xl hover:bg-blue-700 transition shadow-md hover:shadow-lg"
                    >
                        Login
                    </a> */}

                </div>

                {/* ================= MOBILE BUTTON ================= */}
                <button
                    onClick={() => setOpen(!open)}
                    className="lg:hidden w-11 h-11 rounded-xl border border-gray-200 flex items-center justify-center hover:bg-gray-50 transition"
                >
                    {open ? <X size={24} /> : <Menu size={24} />}
                </button>

            </div>

            {/* ================= MOBILE MENU ================= */}
            <div className={`
                lg:hidden overflow-hidden transition-all duration-500
                ${open ? 'max-h-[900px]' : 'max-h-0'}
            `}>

                <div className="px-5 pb-6 pt-2 bg-white border-t border-gray-100">

                    <div className="space-y-1">

                        <MobileLink href="/" title="Beranda" />
                        <MobileLink href="/galeri" title="Galeri" />
                        <MobileLink href="/news" title="Berita" />
                        <MobileLink href="/prestasi" title="Prestasi" />

                        {/* ================= MOBILE DROPDOWN ================= */}
                        <div className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/70">

                            <button
                                onClick={() => setProfileOpen(!profileOpen)}
                                className="w-full flex items-center justify-between px-4 py-4 text-left text-gray-800 font-medium"
                            >

                                <span>Profil</span>

                                <ChevronDown
                                    size={18}
                                    className={`transition duration-300 ${profileOpen ? 'rotate-180' : ''
                                        }`}
                                />

                            </button>

                            <div className={`
                                overflow-hidden transition-all duration-300
                                ${profileOpen ? 'max-h-[500px]' : 'max-h-0'}
                            `}>

                                <div className="px-2 pb-3 space-y-1">

                                    <MobileDropdownItem title="Sejarah" href="/profil/history" />
                                    <MobileDropdownItem title="Visi dan Misi" href="/profil/visi-misi" />
                                    <MobileDropdownItem title="Logo dan Mars" href="/profil/logo-mars" />
                                    <MobileDropdownItem title="Guru dan Pegawai" href="/profil/guru" />
                                    <MobileDropdownItem title="Program Inovatif" href="/profil/program" />
                                    <MobileDropdownItem title="Alumni" href="/profil/alumni" />
                                    <MobileDropdownItem title="Sarana dan Prasarana" href="/profil/sarana" />

                                </div>

                            </div>

                        </div>

                        {/* LOGIN */}
                        {/* <a
                            href="/login"
                            className="mt-4 block bg-blue-600 text-white text-center py-3 rounded-2xl font-medium shadow-md hover:bg-blue-700 transition"
                        >
                            Login
                        </a> */}

                    </div>

                </div>

            </div>

        </nav>
    )
}

/* ================= COMPONENTS ================= */

function NavLink({ href, title }) {
    return (
        <a
            href={href}
            className="relative hover:text-blue-600 transition after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-blue-600 after:transition-all hover:after:w-full"
        >
            {title}
        </a>
    )
}

function DropdownItem({ title, href }) {
    return (
        <a
            href={href}
            className="block px-5 py-3 hover:bg-blue-50 hover:text-blue-600 transition"
        >
            {title}
        </a>
    )
}

function MobileLink({ href, title }) {
    return (
        <a
            href={href}
            className="block px-4 py-4 rounded-2xl text-gray-700 font-medium hover:bg-blue-50 hover:text-blue-600 transition"
        >
            {title}
        </a>
    )
}

function MobileDropdownItem({ href, title }) {
    return (
        <a
            href={href}
            className="block px-4 py-3 rounded-xl text-sm text-gray-600 hover:bg-white hover:text-blue-600 transition"
        >
            {title}
        </a>
    )
}