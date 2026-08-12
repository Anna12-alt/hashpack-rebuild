import { useState } from "react";

export default function NFT({ setScreen }) {
    const [hasNFT, setHasNFT] = useState(false);

    return (
        <div className="min-h-screen bg-gradient-to-b from-[#0f172a] to-black text-white p-6">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-lg font-semibold">
                    🎁 Sưu tập của bạn
                </h1>

                <button onClick={() => setScreen("home")}>
                    ✖
                </button>
            </div>

            {/* ================= EMPTY ================= */}
            {!hasNFT && (
                <div className="flex flex-col items-center justify-center mt-20 text-center">

                    <div className="text-6xl mb-4">🎁</div>

                    <h2 className="text-lg font-semibold">
                        Bạn chưa có NFT nào
                    </h2>

                    <p className="text-gray-400 text-sm mt-2 max-w-xs">
                        NFT là tài sản số như vé, voucher hoặc vật phẩm sưu tập
                    </p>

                    {/* 🔥 PRIMARY: NFT MARKET */}
                    <button
                        onClick={() => setScreen("nftmarket")}
                        className="mt-6 bg-indigo-500 px-6 py-3 rounded-xl"
                    >
                        🔍 Khám phá NFT
                    </button>

                    {/* SECONDARY: DEMO */}
                    <button
                        onClick={() => setHasNFT(true)}
                        className="mt-3 bg-yellow-400 text-black px-6 py-3 rounded-xl font-semibold"
                    >
                        🎁 Nhận NFT mẫu
                    </button>

                </div>
            )}

            {/* ================= NFT GRID ================= */}
            {hasNFT && (
                <div>

                    {/* TITLE + ACTION */}
                    <div className="flex justify-between items-center mb-3">
                        <p className="text-gray-400 text-sm">
                            Bộ sưu tập
                        </p>

                        <button
                            onClick={() => setScreen("nftmarket")}
                            className="text-indigo-400 text-sm"
                        >
                            Khám phá thêm
                        </button>
                    </div>

                    <div className="grid grid-cols-2 gap-4">

                        <div className="bg-[#1e293b] p-4 rounded-xl">
                            <div className="text-4xl">🖼</div>
                            <p className="mt-2 text-sm font-medium">
                                NFT #001
                            </p>
                            <p className="text-xs text-gray-400">
                                Tài sản sưu tập
                            </p>
                        </div>

                        <div className="bg-[#1e293b] p-4 rounded-xl">
                            <div className="text-4xl">☕</div>
                            <p className="mt-2 text-sm font-medium">
                                Voucher Coffee
                            </p>
                            <p className="text-xs text-gray-400">
                                NFT tiện ích
                            </p>
                        </div>

                    </div>

                </div>
            )}

        </div>
    );
}