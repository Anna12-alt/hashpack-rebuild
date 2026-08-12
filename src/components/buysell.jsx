import { motion } from "framer-motion";
import { useState } from "react";

const tokens = [
    {
        name: "HBAR",
        price: "2,471.79 đ",
        change: "+0%",
        icon: "H",
        color: "bg-black"
    },
    {
        name: "USDC",
        price: "26,178 đ",
        change: "-0.29%",
        icon: "$",
        color: "bg-blue-500"
    },
    {
        name: "PACK",
        price: "239 đ",
        change: "-4.34%",
        icon: "🐾",
        color: "bg-indigo-500"
    }
];

export default function BuySell({ setScreen, tab, setTab }) {
    const [selectedToken, setSelectedToken] = useState(null);
    const [showPayment, setShowPayment] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-[#020617] text-white p-5 pb-24">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <p className="text-2xl font-bold">
                        {tab === "buy" ? "Mua Crypto" : "Bán Crypto"}
                    </p>
                    <p className="text-sm text-gray-400">
                        Chọn loại tài sản
                    </p>
                </div>

                <button onClick={() => setScreen("home")} className="text-xl">
                    ✕
                </button>
            </div>

            {/* TAB */}
            <div className="flex bg-white/5 p-1 rounded-xl mb-6">
                <button
                    onClick={() => setTab("buy")}
                    className={`flex-1 py-2 rounded-lg text-sm ${tab === "buy"
                            ? "bg-yellow-400 text-black font-semibold"
                            : "text-gray-400"
                        }`}
                >
                    Mua
                </button>

                <button
                    onClick={() => setTab("sell")}
                    className={`flex-1 py-2 rounded-lg text-sm ${tab === "sell"
                            ? "bg-indigo-500 font-semibold"
                            : "text-gray-400"
                        }`}
                >
                    Bán
                </button>
            </div>

            {/* TOKEN LIST */}
            <div className="space-y-4">
                {tokens.map((token, i) => (
                    <motion.div
                        key={token.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="bg-white/5 p-4 rounded-xl flex items-center justify-between hover:bg-white/10 transition"
                    >
                        {/* LEFT */}
                        <div className="flex items-center gap-3">
                            <div className={`${token.color} w-10 h-10 rounded-full flex items-center justify-center`}>
                                {token.icon}
                            </div>

                            <div>
                                <p className="font-semibold">{token.name}</p>
                                <p className="text-xs text-gray-400">
                                    {token.price}{" "}
                                    <span className={token.change.includes("-") ? "text-red-400" : "text-green-400"}>
                                        ({token.change})
                                    </span>
                                </p>
                            </div>
                        </div>

                        {/* ACTION */}
                        <button
                            onClick={() => {
                                setSelectedToken(token);
                                if (tab === "buy") setShowPayment(true);
                            }}
                            className="bg-indigo-500 px-4 py-2 rounded-lg text-sm font-semibold"
                        >
                            {tab === "buy" ? "Mua" : "Bán"}
                        </button>
                    </motion.div>
                ))}
            </div>

            {/* NOTE */}
            <p className="text-center text-xs text-gray-500 mt-6">
                Giá chỉ mang tính minh hoạ 💫
            </p>

            {/* ================= PAYMENT MODAL ================= */}
            {showPayment && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end z-50">

                    <div className="w-full bg-[#0f172a] rounded-t-3xl p-5 animate-slideUp">

                        {/* HANDLE */}
                        <div className="w-12 h-1 bg-gray-500 rounded-full mx-auto mb-4"></div>

                        <p className="text-lg font-semibold mb-4">
                            Chọn phương thức thanh toán
                        </p>

                        {/* 🌍 GLOBAL */}
                        <p className="text-xs text-gray-400 mb-2">
                            🌍 Quốc tế
                        </p>

                        <div className="space-y-2 mb-4">
                            {["Coinbase", "MoonPay", "Banxa"].map((item) => (
                                <div
                                    key={item}
                                    className="bg-white/5 p-3 rounded-xl flex justify-between items-center"
                                >
                                    <p>{item}</p>
                                    <span className="text-xs text-gray-400">
                                        Đối tác
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* 🇻🇳 LOCAL */}
                        <p className="text-xs text-gray-400 mb-2">
                            🇻🇳 Việt Nam (đề xuất)
                        </p>

                        <div className="space-y-2">
                            {["MoMo", "ZaloPay"].map((item) => (
                                <div
                                    key={item}
                                    className="bg-white/5 p-3 rounded-xl flex justify-between items-center"
                                >
                                    <p>{item}</p>
                                    <span className="text-xs text-yellow-400">
                                        Sắp hỗ trợ
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* DISCLAIMER */}
                        <p className="text-xs text-gray-500 mt-4 text-center">
                            Thanh toán sẽ được xử lý qua đối tác bên thứ 3
                        </p>

                        {/* ACTION */}
                        <button
                            onClick={() => setShowPayment(false)}
                            className="w-full mt-5 bg-indigo-500 py-3 rounded-xl font-semibold"
                        >
                            Đóng
                        </button>

                    </div>
                </div>
            )}
        </div>
    );
}