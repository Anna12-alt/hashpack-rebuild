import { motion } from "framer-motion";

export default function Staking() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#020617] text-white p-5 pb-24">

            {/* HEADER */}
            <div className="mb-6">
                <p className="text-xl font-semibold">Tích luỹ tài sản</p>
                <p className="text-sm text-gray-400">
                    Kiếm thêm thu nhập từ crypto của bạn 💰
                </p>
            </div>

            {/* TOKEN SELECT */}
            <div className="flex gap-3 mb-6 overflow-x-auto">
                {["PACK", "HBAR", "SAUCE"].map((token, i) => (
                    <div
                        key={token}
                        className={`px-4 py-2 rounded-full text-sm ${i === 0 ? "bg-indigo-500" : "bg-white/10"
                            }`}
                    >
                        {token}
                    </div>
                ))}
            </div>

            {/* MAIN CARD */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 p-6 rounded-2xl text-center"
            >
                <h2 className="text-xl font-bold">
                    Tích luỹ PACK ngay hôm nay ✨
                </h2>

                <p className="text-gray-400 mt-3 text-sm">
                    Gửi PACK để nhận thưởng ~5% mỗi năm.
                </p>

                <button className="mt-5 bg-indigo-500 px-6 py-3 rounded-xl font-semibold">
                    Bắt đầu tích luỹ
                </button>

                <p className="text-xs text-gray-500 mt-4">
                    Bạn có thể rút bất cứ lúc nào
                </p>
            </motion.div>

            {/* SECOND CARD */}
            <div className="mt-6 bg-white/5 p-5 rounded-2xl text-center">
                <p className="font-semibold">
                    Chưa có PACK?
                </p>

                <p className="text-sm text-gray-400 mt-2">
                    Mua PACK để bắt đầu kiếm thưởng ngay 🚀
                </p>

                <button className="mt-4 bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold">
                    Mua PACK
                </button>
            </div>

            {/* EDUCATION */}
            <p className="text-center text-xs text-gray-500 mt-6 underline">
                Tìm hiểu thêm về tích luỹ
            </p>

        </div>
    );
}