import { motion } from "framer-motion";

export default function Earn() {
    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#020617] text-white p-5 pb-24">

            {/* HEADER */}
            <div className="mb-6 text-center">
                <p className="text-xl font-semibold">Nhiệm vụ & Phần thưởng 🎯</p>
                <p className="text-sm text-gray-400">
                    Hoàn thành nhiệm vụ để nhận quà mỗi ngày
                </p>
            </div>

            {/* PROGRESS */}
            <div className="bg-white/5 p-4 rounded-xl mb-5">
                <p className="text-sm text-gray-400">Tiến độ hôm nay</p>

                <div className="w-full bg-white/10 h-2 rounded-full mt-2">
                    <div className="bg-yellow-400 h-2 w-1/3 rounded-full"></div>
                </div>

                <p className="text-xs mt-2 text-gray-400">1/3 nhiệm vụ hoàn thành</p>
            </div>

            {/* TASK LIST */}
            <div className="space-y-4">

                {/* TASK 1 */}
                <motion.div
                    whileTap={{ scale: 0.97 }}
                    className="bg-white/5 p-4 rounded-xl"
                >
                    <p className="font-semibold">📷 Quét QR 3 lần</p>
                    <p className="text-xs text-gray-400 mt-1">
                        Nhận NFT thưởng 🎁
                    </p>

                    <div className="mt-2 w-full bg-white/10 h-2 rounded-full">
                        <div className="bg-indigo-500 h-2 w-1/3 rounded-full"></div>
                    </div>

                    <button className="mt-3 bg-indigo-500 px-4 py-2 rounded-lg text-sm">
                        Tiếp tục
                    </button>
                </motion.div>

                {/* TASK 2 */}
                <motion.div
                    whileTap={{ scale: 0.97 }}
                    className="bg-white/5 p-4 rounded-xl"
                >
                    <p className="font-semibold">💸 Chuyển tiền lần đầu</p>
                    <p className="text-xs text-gray-400 mt-1">
                        Nhận 5 HBAR thưởng 💰
                    </p>

                    <button className="mt-3 bg-yellow-400 text-black px-4 py-2 rounded-lg text-sm">
                        Nhận thưởng
                    </button>
                </motion.div>

                {/* TASK 3 */}
                <motion.div
                    whileTap={{ scale: 0.97 }}
                    className="bg-white/5 p-4 rounded-xl"
                >
                    <p className="font-semibold">🎁 Thu thập NFT đầu tiên</p>
                    <p className="text-xs text-gray-400 mt-1">
                        Nhận voucher giảm giá
                    </p>

                    <button className="mt-3 bg-white/10 px-4 py-2 rounded-lg text-sm">
                        Khám phá
                    </button>
                </motion.div>

            </div>

            {/* DAILY REWARD BOX */}
            <motion.div
                whileHover={{ scale: 1.03 }}
                className="mt-6 bg-gradient-to-r from-yellow-400/20 to-orange-500/20 p-5 rounded-2xl text-center"
            >
                <p className="font-semibold">🎁 Thưởng hôm nay</p>
                <p className="text-sm text-gray-400 mt-2">
                    Hoàn thành tất cả nhiệm vụ để mở rương
                </p>

                <button className="mt-4 bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold">
                    Mở rương
                </button>
            </motion.div>

        </div>
    );
}