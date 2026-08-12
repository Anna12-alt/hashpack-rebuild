export default function SaucerSwap({ setScreen }) {
    return (
        <div className="min-h-screen bg-black text-white p-4">

            <div className="flex justify-between mb-4">
                <p>Saucerswap</p>
                <button onClick={() => setScreen("dapp")}>✖</button>
            </div>

            <p className="text-gray-400">
                Đây là giao diện swap (demo)
            </p>

        </div>
    );
}