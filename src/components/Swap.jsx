import { useState } from "react";

export default function Swap({ setScreen }) {
    const [fromAmount, setFromAmount] = useState("");
    const [selectedToken, setSelectedToken] = useState({
        name: "Bitcoin",
        symbol: "BTC"
    });
    const [showModal, setShowModal] = useState(false);

    const tokens = [
        { name: "Bitcoin", symbol: "BTC" },
        { name: "Ethereum", symbol: "ETH" },
        { name: "Monero", symbol: "XMR" },
        { name: "Polygon", symbol: "POL" },
    ];

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-black text-white p-4">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-4">
                <p className="text-lg font-semibold">Swap</p>
                <button onClick={() => setScreen("home")}>✖</button>
            </div>

            {/* SUBTEXT */}
            <p className="text-xs text-gray-400 mb-4">
                Chuyển đổi tài sản sang mạng Hedera
            </p>

            {/* ================= FROM ================= */}
            <div className="bg-[#1e293b] p-4 rounded-2xl mb-3">

                <p className="text-sm text-gray-400 mb-2">
                    Bạn trả
                </p>

                {/* TOKEN SELECT */}
                <button
                    onClick={() => setShowModal(true)}
                    className="w-full bg-white/10 py-3 rounded-xl mb-3 flex justify-between items-center px-3"
                >
                    <span>{selectedToken.name}</span>
                    <span className="text-xs text-gray-400">
                        {selectedToken.symbol}
                    </span>
                </button>

                <input
                    value={fromAmount}
                    onChange={(e) => setFromAmount(e.target.value)}
                    placeholder="Nhập số lượng"
                    className="w-full bg-transparent outline-none text-xl"
                />
            </div>

            {/* SWITCH */}
            <div className="flex justify-center my-2">
                <div className="bg-[#1e293b] p-2 rounded-full">
                    🔄
                </div>
            </div>

            {/* ================= TO ================= */}
            <div className="bg-[#1e293b] p-4 rounded-2xl mb-4">

                <p className="text-sm text-gray-400 mb-2">
                    Bạn nhận (ước tính)
                </p>

                <div className="flex justify-between items-center mb-3">
                    <div className="bg-white/10 px-3 py-2 rounded-xl text-sm">
                        Hedera
                    </div>

                    <span className="text-xs text-gray-400">
                        Network
                    </span>
                </div>

                <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
                        H
                    </div>
                    <p className="font-medium">
                        Hedera Hashgraph
                    </p>
                </div>

                <input
                    readOnly
                    placeholder="--"
                    className="w-full bg-transparent outline-none text-xl text-gray-400"
                />
            </div>

            {/* INFO */}
            <div className="bg-white/5 p-3 rounded-xl text-xs text-gray-400 mb-4 space-y-1">
                <p>Tỷ giá: ~1 HBAR ≈ 24,600đ</p>
                <p>Phí mạng: ~0.1 HBAR</p>
                <p>Thời gian xử lý: ~5 giây</p>
            </div>

            {/* CTA */}
            <button className="w-full bg-indigo-500 py-3 rounded-xl font-medium">
                Xem trước giao dịch
            </button>

            {/* ================= MODAL ================= */}
            {showModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-end z-50">

                    <div className="w-full bg-[#0f172a] rounded-t-3xl p-5 shadow-2xl animate-slideUp">

                        <div className="w-12 h-1 bg-gray-500 rounded-full mx-auto mb-4"></div>

                        {/* SEARCH */}
                        <input
                            placeholder="Tìm token..."
                            className="w-full p-3 rounded-xl bg-white/5 mb-4 outline-none text-sm"
                        />

                        <p className="text-lg font-semibold mb-3">
                            Chọn token
                        </p>

                        {/* LIST */}
                        <div className="space-y-2 max-h-64 overflow-y-auto">

                            {tokens.map((token) => (
                                <div
                                    key={token.symbol}
                                    onClick={() => {
                                        setSelectedToken(token);
                                        setShowModal(false);
                                    }}
                                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition cursor-pointer"
                                >
                                    <div className="w-9 h-9 bg-black rounded-full flex items-center justify-center text-sm">
                                        {token.symbol[0]}
                                    </div>

                                    <div>
                                        <p className="font-medium">
                                            {token.name}
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            {token.symbol}
                                        </p>
                                    </div>
                                </div>
                            ))}

                        </div>

                        {/* BUTTONS */}
                        <div className="flex gap-3 mt-5">
                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 bg-red-400 py-3 rounded-xl font-medium"
                            >
                                Đóng
                            </button>

                            <button
                                onClick={() => setShowModal(false)}
                                className="flex-1 bg-indigo-500 py-3 rounded-xl font-medium"
                            >
                                Xong
                            </button>
                        </div>

                    </div>
                </div>
            )}

        </div>
    );
}