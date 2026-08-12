import { useState } from "react";

export default function Dapp({ setScreen }) {

    const [url, setUrl] = useState("");
    const [activeUrl, setActiveUrl] = useState("");

    const handleLoad = () => {
        if (!url) return;

        let formatted = url.startsWith("http")
            ? url
            : `https://${url}`;

        setActiveUrl(formatted);
        setUrl(formatted); // 👉 auto fill URL bar giống HashPack
    };

    const openExternal = () => {
        if (activeUrl) {
            window.open(activeUrl, "_blank");
        }
    };

    return (
        <div className="min-h-screen bg-[#0f172a] text-white flex flex-col">

            {/* HEADER */}
            <div className="flex justify-between items-center p-4">
                <p className="text-lg font-semibold">DApp Browser</p>
                <button onClick={() => setScreen("home")}>✖</button>
            </div>

            {/* URL BAR */}
            <div className="flex gap-2 px-4 mb-4">
                <input
                    value={url}
                    onChange={(e) => setUrl(e.target.value)}
                    placeholder="Load custom dapp URL"
                    className="flex-1 p-3 rounded-xl bg-white/5 outline-none text-sm"
                />

                <button
                    onClick={handleLoad}
                    className="bg-indigo-500 px-4 rounded-xl"
                >
                    Load
                </button>
            </div>

            {/* 🔥 SUGGESTED DAPPS */}
            {!activeUrl && (
                <div className="px-4">

                    <p className="text-gray-400 text-sm mb-2">
                        DApp phổ biến
                    </p>

                    <div className="space-y-3">

                        <div
                            onClick={() => {
                                const link = "https://www.saucerswap.finance";
                                setActiveUrl(link);
                                setUrl(link);
                            }}
                            className="bg-[#1e293b] p-4 rounded-xl cursor-pointer hover:bg-[#2a3b52] transition"
                        >
                            🥞 Saucerswap
                            <p className="text-xs text-gray-400">
                                Swap token
                            </p>
                        </div>

                        <div
                            onClick={() => {
                                const link = "https://zuse.market";
                                setActiveUrl(link);
                                setUrl(link);
                            }}
                            className="bg-[#1e293b] p-4 rounded-xl cursor-pointer hover:bg-[#2a3b52] transition"
                        >
                            🖼 NFT Marketplace
                            <p className="text-xs text-gray-400">
                                Mua bán NFT
                            </p>
                        </div>

                    </div>

                </div>
            )}

            {/* 🔥 WEB VIEW */}
            {activeUrl && (
                <div className="flex-1 flex flex-col">

                    {/* URL DISPLAY + ACTION */}
                    <div className="flex justify-between items-center px-4 mb-2 text-xs text-gray-400">
                        <span className="truncate">{activeUrl}</span>

                        <button
                            onClick={openExternal}
                            className="text-yellow-400 ml-2"
                        >
                            Mở ngoài
                        </button>
                    </div>

                    {/* ⚠️ FIX HEIGHT + BORDER */}
                    <iframe
                        src={activeUrl}
                        title="dapp"
                        className="w-full flex-1 border-none"
                    />

                </div>
            )}

        </div>
    );
}