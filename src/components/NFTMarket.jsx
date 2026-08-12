export default function NFTMarket({ setScreen }) {
    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-4">

            {/* HEADER */}
            <div className="flex justify-between mb-6">
                <h1 className="text-lg font-semibold">
                    🖼 NFT Marketplace
                </h1>

                <button onClick={() => setScreen("nft")}>
                    ✖
                </button>
            </div>

            {/* LIST */}
            <div className="space-y-3">

                <div className="bg-[#1e293b] p-4 rounded-xl">
                    🖼 NFT Art #001
                    <p className="text-xs text-gray-400">
                        50 HBAR
                    </p>
                </div>

                <div className="bg-[#1e293b] p-4 rounded-xl">
                    🎫 Event Ticket NFT
                    <p className="text-xs text-gray-400">
                        20 HBAR
                    </p>
                </div>

            </div>

        </div>
    );
}