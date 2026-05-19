import { AnimatePresence, motion } from "framer-motion";

export default function PageLoader({ loading }) {

    return (

        <AnimatePresence>

            {loading && (

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="fixed inset-0 z-[9999] bg-white flex items-center justify-center"
                >

                    <div className="text-center">

                        <img
                            src="/images/Logo.png"
                            className="w-24 mx-auto mb-5"
                        />

                        <h1 className="text-2xl font-bold text-gray-900 mb-5">
                            SMA Negeri 1 Seririt
                        </h1>

                        <div className="w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin mx-auto"></div>

                    </div>

                </motion.div>

            )}

        </AnimatePresence>
    );
}