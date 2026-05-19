import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function FAQSection() {

    const faqs = [
        {
            question: "Bagaimana cara mendaftar di sekolah ini?",
            answer: "Pendaftaran dapat dilakukan secara online melalui website resmi sekolah pada menu PPDB atau datang langsung ke sekolah."
        },
        {
            question: "Apa saja jurusan yang tersedia?",
            answer: "Sekolah menyediakan berbagai jurusan unggulan sesuai kebutuhan industri dan perkembangan zaman."
        },
        {
            question: "Apakah tersedia beasiswa?",
            answer: "Ya, sekolah menyediakan beberapa program beasiswa bagi siswa berprestasi maupun yang membutuhkan bantuan finansial."
        },
        {
            question: "Bagaimana fasilitas di sekolah?",
            answer: "Sekolah dilengkapi dengan fasilitas modern seperti laboratorium, ruang multimedia, dan area belajar yang nyaman."
        },
        {
            question: "Bagaimana cara menghubungi pihak sekolah?",
            answer: "Anda dapat menghubungi melalui kontak yang tersedia di halaman website atau datang langsung ke kantor sekolah."
        }
    ];

    const [activeIndex, setActiveIndex] = useState(null);

    function toggle(index) {
        setActiveIndex(activeIndex === index ? null : index);
    }

    return (
        <section className="bg-gray-50 py-20">
            <div className="max-w-7xl mx-auto px-4">

                {/* HEADER */}
                <div className="text-center mb-12">
                    <p className="text-sm text-blue-600 font-medium mb-2">
                        Bantuan & Informasi
                    </p>

                    <h2 className="text-3xl md:text-4xl font-bold">
                        Pertanyaan Umum (FAQ)
                    </h2>

                    <p className="text-gray-500 mt-3">
                        Temukan jawaban atas pertanyaan yang sering diajukan.
                    </p>
                </div>

                {/* LIST FAQ */}
                <div className="space-y-3">

                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="w-full bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden"
                        >

                            {/* QUESTION */}
                            <button
                                onClick={() => toggle(index)}
                                className="w-full flex justify-between items-center p-5 text-left gap-4"
                            >
                                <span className="font-medium text-gray-800">
                                    {faq.question}
                                </span>

                                <span className="text-xl">
                                    {activeIndex === index ? "−" : "+"}
                                </span>
                            </button>

                            {/* ANSWER */}
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{
                                            duration: 0.3,
                                            ease: [0.4, 0, 0.2, 1]
                                        }}
                                        className="overflow-hidden px-5 pb-5 text-gray-600 text-sm leading-relaxed"
                                    >
                                        {faq.answer}
                                    </motion.div>
                                )}
                            </AnimatePresence>

                        </div>
                    ))}

                </div>

            </div>
        </section>
    );
}