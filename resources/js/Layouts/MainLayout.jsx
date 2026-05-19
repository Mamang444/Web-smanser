import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";
import PageLoader from "@/Components/PageLoader";

import { useEffect, useState } from "react";
import { router } from "@inertiajs/react";

export default function MainLayout({ children }) {

    const [loading, setLoading] = useState(false);

    useEffect(() => {

        // SAAT MULAI PINDAH HALAMAN
        const start = () => {
            setLoading(true);
        };

        // SAAT HALAMAN SELESAI DIMUAT
        const finish = () => {
            setTimeout(() => {
                setLoading(false);
            }, 300); // agar animasi lebih smooth
        };

        const removeStart = router.on('start', start);
        const removeFinish = router.on('finish', finish);

        return () => {
            removeStart();
            removeFinish();
        };

    }, []);

    return (
        <div className="min-h-screen flex flex-col">

            {/* LOADING SCREEN */}
            <PageLoader loading={loading} />

            {/* NAVBAR */}
            <Navbar />

            {/* CONTENT */}
            <main className="flex-1">
                {children}
            </main>

            {/* FOOTER */}
            <Footer />

        </div>
    );
}