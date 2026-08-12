import { motion } from "framer-motion";

export default function Send({
    setScreen,
    receiver,
    setReceiver
}) {

    // 👉 fake mapping (giống ngân hàng nhận diện tên)
    const getName = (address) => {
        if (address === "0.0.1234") return "Anh Nam";
        if (address === "0.0.5678") return "Minh Anh";
        return null;
    };

    const receiverName = getName(receiver);

    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-6 pb-24">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-xl font-semibold">
                    Chuyển tiền
                </h1>

                <button onClick={() => setScreen("home")}>
                    ✖
                </button>
            </div>

            {/* INPUT */}
            <div className="bg-white/5 p-4 rounded-xl">

                <p className="text-sm text-gray-400 mb-2">
                    Người nhận
                </p>

                <input
                    value={receiver}
                    onChange={(e) => setReceiver(e.target.value)}
                    placeholder="Tên, số điện thoại hoặc ví"
                    className="w-full bg-transparent outline-none text-white"
                />

            </div>

            {/* 🔥 HIỂN THỊ NGƯỜI NHẬN (QUAN TRỌNG NHẤT) */}
            {receiver && (
                <div className="mt-4 bg-green-500/10 p-3 rounded-xl">

                    <p className="text-xs text-gray-400">
                        Người nhận
                    </p>

                    <p className="font-semibold">
                        {receiverName || "Không xác định"}
                    </p>

                    <p className="text-xs text-gray-400 break-all">
                        {receiver}
                    </p>

                </div>
            )}

            {/* QR BUTTON */}
            <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setScreen("scan")}
                className="mt-4 w-full bg-yellow-400 text-black py-3 rounded-xl font-semibold"
            >
                📷 Quét mã QR
            </motion.button>

            {/* DIVIDER */}
            <div className="flex items-center gap-2 text-gray-500 text-sm mt-6">
                <div className="flex-1 h-[1px] bg-gray-700"></div>
                Hoặc nhập ví
                <div className="flex-1 h-[1px] bg-gray-700"></div>
            </div>

            {/* ADDRESS INPUT */}
            <div className="mt-4 bg-[#020617] border border-gray-700 p-4 rounded-xl">

                <p className="text-xs text-gray-400 mb-2">
                    Địa chỉ ví
                </p>

                <input
                    value={receiver}
                    onChange={(e) => setReceiver(e.target.value)}
                    placeholder="0.0.xxxx"
                    className="w-full bg-transparent outline-none text-white text-sm"
                />

            </div>

            {/* RECENTS */}
            <div className="mt-6">
                <p className="text-gray-400 text-sm mb-3">
                    Gần đây
                </p>

                <div className="space-y-3">

                    {/* ITEM 1 */}
                    <div
                        onClick={() => setReceiver("0.0.1234")}
                        className="bg-white/5 p-3 rounded-xl flex items-center gap-3 cursor-pointer hover:bg-white/10 transition"
                    >
                        <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                            A
                        </div>

                        <div>
                            <p>Anh Nam</p>
                            <p className="text-xs text-gray-400">
                                0.0.1234
                            </p>
                        </div>
                    </div>

                    {/* ITEM 2 */}
                    <div
                        onClick={() => setReceiver("0.0.5678")}
                        className="bg-white/5 p-3 rounded-xl flex items-center gap-3 cursor-pointer hover:bg-white/10 transition"
                    >
                        <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                            M
                        </div>

                        <div>
                            <p>Minh Anh</p>
                            <p className="text-xs text-gray-400">
                                0.0.5678
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* ACTION */}
            <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setScreen("confirm")}
                className="mt-8 w-full bg-indigo-500 py-3 rounded-xl font-semibold"
            >
                Tiếp tục
            </motion.button>

        </div>
    );
}