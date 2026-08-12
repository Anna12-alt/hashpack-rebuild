import { motion } from "framer-motion";

export default function Confirm({ setScreen, amount, receiver }) {

    const displayAmount = amount
        ? Number(amount).toLocaleString()
        : "100,000";

    // 👉 fake name mapping (giống ngân hàng)
    const getName = (address) => {
        if (address === "0.0.1234") return "Anh Nam";
        if (address === "0.0.5678") return "Minh Anh";
        return "Người nhận";
    };

    const receiverName = getName(receiver);

    return (
        <div className="min-h-screen bg-[#0f172a] text-white flex flex-col justify-between p-6">

            {/* ================= CONTENT ================= */}
            <div>

                {/* HEADER */}
                <div className="flex justify-between items-center mb-6">
                    <p className="text-gray-400 text-sm">
                        Xác nhận giao dịch
                    </p>

                    <button onClick={() => setScreen("send")}>
                        ✖
                    </button>
                </div>

                {/* 💥 AMOUNT (FOCUS NHẤT) */}
                <div className="text-center mt-2">

                    <p className="text-gray-400 text-sm">
                        Số tiền chuyển
                    </p>

                    <h1 className="text-4xl font-bold mt-2 text-yellow-400">
                        {displayAmount} ₫
                    </h1>

                    <p className="text-gray-400 text-sm mt-2">
                        ≈ 30 HBAR
                    </p>

                </div>

                {/* 💥 RECEIVER (GIỐNG NGÂN HÀNG) */}
                <div className="mt-6 bg-[#1e293b] p-4 rounded-xl">

                    <p className="text-xs text-gray-400">
                        Người nhận
                    </p>

                    <p className="text-lg font-semibold mt-1">
                        {receiverName}
                    </p>

                    <p className="text-xs text-gray-400 break-all">
                        {receiver || "Chưa nhập"}
                    </p>

                    <p className="text-xs text-gray-500 mt-1">
                        Hedera Network
                    </p>

                </div>

                {/* 💥 DETAIL (GIỐNG BILL NGÂN HÀNG) */}
                <div className="mt-6 bg-white/5 p-4 rounded-xl space-y-3 text-sm">

                    <div className="flex justify-between">
                        <p className="text-gray-400">Phí giao dịch</p>
                        <p>~1,000 đ</p>
                    </div>

                    <div className="flex justify-between">
                        <p className="text-gray-400">Tổng thanh toán</p>
                        <p className="font-semibold text-white">
                            {displayAmount} ₫
                        </p>
                    </div>

                    <div className="flex justify-between">
                        <p className="text-gray-400">Thời gian xử lý</p>
                        <p>~5 giây</p>
                    </div>

                </div>

                {/* 🔒 SECURITY */}
                <div className="mt-6 text-center space-y-1">
                    <p className="text-xs text-gray-500">
                        🔒 Giao dịch được xác thực trên blockchain
                    </p>

                    <p className="text-xs text-gray-500">
                        Không thể hoàn tác sau khi gửi
                    </p>
                </div>

            </div>

            {/* ================= ACTION ================= */}
            <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => setScreen("success")}
                className="w-full bg-yellow-400 text-black py-3 rounded-xl font-semibold"
            >
                Xác nhận chuyển tiền
            </motion.button>

        </div>
    );
}