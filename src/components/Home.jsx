import { motion } from "framer-motion";

export default function Home({ setScreen, setTradeTab }) {
    return (
        <div className="w-full text-white px-4 pt-4">

            {/* HEADER */}
            <div className="flex justify-between items-center">
                <div>
                    <p className="font-semibold text-lg">Cabybara</p>
                    <p className="text-xs text-gray-400">
                        0.0.10375458
                    </p>
                </div>

                <div className="flex gap-4 text-gray-400">
                    🔄 ✉️ ☰
                </div>
            </div>

            {/* 💎 BALANCE (gọn lại nhưng đậm hơn) */}
            <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-5 rounded-2xl bg-gradient-to-br from-[#1e1b4b] to-[#312e81] shadow-lg"
            >
                <p className="text-sm text-gray-300">Tổng tài sản</p>

                <h2 className="text-4xl font-bold mt-2">
                    2,460,000 đ
                </h2>

                <p className="text-gray-400 text-sm mt-1">
                    ≈ 100 HBAR
                </p>
            </motion.div>

            {/* 🔥 ACTION (đưa ra ngoài → nhìn chuyên nghiệp hơn) */}
            <div className="mt-4 space-y-3">

                <div className="flex gap-3">
                    <button
                        onClick={() => {
                            setTradeTab("buy");
                            setScreen("trade");
                        }}
                        className="flex-1 bg-yellow-400 text-black py-3 rounded-xl font-semibold"
                    >
                        Mua
                    </button>

                    <button
                        onClick={() => {
                            setTradeTab("sell");
                            setScreen("trade");
                        }}
                        className="flex-1 bg-indigo-500 py-3 rounded-xl font-semibold"
                    >
                        Bán
                    </button>
                </div>

                <div className="flex gap-3">
                    <button
                        onClick={() => setScreen("receive")}
                        className="flex-1 bg-[#1e293b] py-3 rounded-xl"
                    >
                        📥 Nhận
                    </button>

                    <button
                        onClick={() => setScreen("send")}
                        className="flex-1 bg-[#1e293b] py-3 rounded-xl"
                    >
                        📤 Chuyển
                    </button>
                </div>

            </div>

            {/* 💼 ASSET */}
            <div className="mt-5 space-y-3">

                <div className="bg-[#1e293b] p-4 rounded-xl flex justify-between items-center">
                    <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center">
                            H
                        </div>

                        <div>
                            <p className="font-medium">HBAR</p>
                            <p className="text-xs text-gray-400">
                                2,460,000 đ ≈ 100 HBAR
                            </p>
                        </div>
                    </div>

                    <button
                        onClick={() => setScreen("send")}
                        className="text-indigo-400 text-sm"
                    >
                        Gửi
                    </button>
                </div>

                <button
                    onClick={() => setScreen("addToken")}
                    className="w-full border border-dashed border-gray-600 py-3 rounded-xl text-gray-400 text-sm"
                >
                    ➕ Thêm tài sản
                </button>

            </div>

            {/* 🔥 FEATURES (to hơn + nổi hơn) */}
            <div className="grid grid-cols-3 gap-3 mt-5 mb-2">

                <button
                    onClick={() => setScreen("swap")}
                    className="bg-[#1e293b] py-5 rounded-xl text-center"
                >
                    🔄
                    <p className="mt-1 font-medium">Swap</p>
                </button>

                <button
                    onClick={() => setScreen("history")}
                    className="bg-[#1e293b] py-5 rounded-xl text-center"
                >
                    🧾
                    <p className="mt-1 font-medium">Giao dịch</p>
                </button>

                <button
                    onClick={() => setScreen("dapp")}
                    className="bg-[#1e293b] py-5 rounded-xl text-center"
                >
                    🌐
                    <p className="mt-1 font-medium">DApp</p>
                </button>

            </div>

        </div>
    );
}