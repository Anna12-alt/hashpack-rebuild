import { motion } from "framer-motion";

export default function AddToken({ setScreen }) {
    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-5 pb-32">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
                <p className="text-lg font-semibold">Thêm tài sản</p>
                <button onClick={() => setScreen("home")}>✖</button>
            </div>

            {/* DESCRIPTION */}
            <div className="bg-white/5 p-4 rounded-xl mb-6">
                <p className="text-sm text-gray-300">
                    Để nhận tài sản mới, bạn cần thêm vào ví trước.
                </p>
                <p className="text-xs text-gray-500 mt-2">
                    Phí mạng ~0.5 HBAR
                </p>
            </div>

            {/* 🔥 SEARCH (NEW - VERY IMPORTANT) */}
            <input
                placeholder="🔍 Tìm token (HBAR, USDC...)"
                className="w-full p-3 rounded-xl bg-white/5 outline-none mb-6"
            />

            {/* POPULAR TOKENS */}
            <p className="text-sm mb-2 text-gray-400">Tài sản phổ biến</p>

            <div className="space-y-3 mb-6">
                {["HBAR", "USDC", "SAUCE"].map((token) => (
                    <div
                        key={token}
                        className="p-4 bg-white/5 rounded-xl flex justify-between items-center"
                    >
                        <p>{token}</p>

                        <button className="text-indigo-400">
                            Thêm
                        </button>
                    </div>
                ))}
            </div>

            {/* INPUT */}
            <p className="text-sm mb-2 text-gray-400">
                Hoặc nhập mã tài sản
            </p>

            <input
                placeholder="Ví dụ: 0.0.xxxx"
                className="w-full p-3 rounded-xl bg-white/5 outline-none mb-6"
            />

            {/* 🔥 TRANSACTION HISTORY (NEW CORE UX) */}
            <div className="mt-6">
                <p className="text-gray-400 text-sm mb-3">
                    Lịch sử thêm tài sản
                </p>

                <div className="space-y-3">

                    <div className="bg-[#1e293b] p-3 rounded-xl flex justify-between items-center">
                        <div>
                            <p className="font-medium">HBAR</p>
                            <p className="text-xs text-gray-400">
                                Đã thêm thành công
                            </p>
                        </div>
                        <p className="text-xs text-gray-500">
                            2 phút trước
                        </p>
                    </div>

                    <div className="bg-[#1e293b] p-3 rounded-xl flex justify-between items-center">
                        <div>
                            <p className="font-medium">USDC</p>
                            <p className="text-xs text-gray-400">
                                Đã thêm thành công
                            </p>
                        </div>
                        <p className="text-xs text-gray-500">
                            Hôm qua
                        </p>
                    </div>

                </div>
            </div>

            {/* BUTTON */}
            <div className="fixed bottom-0 left-0 w-full bg-[#0f172a] p-4 flex gap-3 border-t border-gray-700">

                <button
                    onClick={() => setScreen("home")}
                    className="flex-1 border border-indigo-400 py-3 rounded-xl"
                >
                    Quay lại
                </button>

                <button className="flex-1 bg-indigo-500 py-3 rounded-xl">
                    Thêm tài sản
                </button>

            </div>

        </div>
    );
}