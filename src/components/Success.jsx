import { motion } from "framer-motion";

export default function Success({ setScreen, receiver, amount }) {

    const displayAmount = amount
        ? Number(amount).toLocaleString()
        : "100,000";

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-black flex flex-col justify-between text-white p-6 pb-28">

            {/* TOP CONTENT */}
            <div className="flex flex-col items-center mt-16">

                {/* SUCCESS ICON */}
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ duration: 0.4 }}
                    className="text-6xl"
                >
                    ✅
                </motion.div>

                {/* FLOAT EFFECT */}
                <motion.div
                    animate={{ y: [-10, -25, -10] }}
                    transition={{ repeat: Infinity, duration: 1.4 }}
                    className="text-2xl mt-3"
                >
                    ✨✨✨
                </motion.div>

                {/* TITLE */}
                <h1 className="text-2xl font-bold mt-4 text-center">
                    Giao dịch thành công 🎉
                </h1>

                {/* AMOUNT */}
                <p className="text-3xl font-bold mt-3 text-yellow-400">
                    {displayAmount} ₫
                </p>

                <p className="text-gray-400 mt-1">
                    ≈ 30 HBAR
                </p>

                {/* RECEIVER */}
                <div className="mt-6 bg-white/5 px-4 py-3 rounded-xl w-full text-center">
                    <p className="text-sm text-gray-400">
                        Đã gửi đến
                    </p>

                    <p className="mt-1 font-medium break-all">
                        {receiver || "Người nhận"}
                    </p>
                </div>

                {/* 🔥 NEW: QUICK ACTIONS (VERY VN STYLE) */}
                <div className="grid grid-cols-2 gap-3 w-full mt-6">

                    <button
                        onClick={() => setScreen("send")}
                        className="bg-indigo-500 py-3 rounded-xl text-sm"
                    >
                        Gửi thêm
                    </button>

                    <button
                        onClick={() => setScreen("receive")}
                        className="bg-white/10 py-3 rounded-xl text-sm"
                    >
                        Nhận tiền
                    </button>

                </div>

                {/* 🔥 NEW: GAMIFICATION */}
                <div className="mt-6 bg-[#1e293b] p-4 rounded-xl w-full text-center">
                    <p className="text-sm text-gray-400">
                        🎁 Thưởng hôm nay
                    </p>

                    <p className="text-yellow-400 font-semibold mt-1">
                        +1 điểm nhiệm vụ
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                        Hoàn thành nhiệm vụ để nhận quà
                    </p>
                </div>

            </div>

            {/* BOTTOM ACTION */}
            <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setScreen("home")}
                className="w-full bg-yellow-400 text-black py-3 rounded-xl font-semibold"
            >
                Về trang chủ
            </motion.button>

        </div>
    );
}