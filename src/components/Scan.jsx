import { motion } from "framer-motion";

export default function Scan({ setScreen, setReceiver }) {
    return (
        <div className="min-h-screen bg-black text-white relative flex flex-col">

            {/* HEADER */}
            <div className="flex justify-between items-center p-4">
                <button
                    onClick={() => setScreen("send")}
                    className="text-gray-400 text-lg"
                >
                    ←
                </button>

                <p className="font-semibold">Quét QR</p>

                <div className="w-6" /> {/* spacer */}
            </div>

            {/* CAMERA AREA */}
            <div className="flex-1 flex flex-col items-center justify-center relative">

                {/* DARK OVERLAY */}
                <div className="absolute inset-0 bg-black/70" />

                {/* SCAN BOX */}
                <div className="relative z-10 w-72 h-72">

                    {/* CORNERS */}
                    <div className="absolute top-0 left-0 w-10 h-10 border-t-4 border-l-4 border-yellow-400 rounded-tl-xl" />
                    <div className="absolute top-0 right-0 w-10 h-10 border-t-4 border-r-4 border-yellow-400 rounded-tr-xl" />
                    <div className="absolute bottom-0 left-0 w-10 h-10 border-b-4 border-l-4 border-yellow-400 rounded-bl-xl" />
                    <div className="absolute bottom-0 right-0 w-10 h-10 border-b-4 border-r-4 border-yellow-400 rounded-br-xl" />

                    {/* QR IMAGE (demo) */}
                    <img
                        src="/qr.png"
                        alt="QR"
                        className="w-full h-full object-contain opacity-80"
                    />

                    {/* SCAN LINE */}
                    <motion.div
                        initial={{ y: 0 }}
                        animate={{ y: 250 }}
                        transition={{
                            repeat: Infinity,
                            duration: 2,
                            ease: "linear"
                        }}
                        className="absolute left-0 w-full h-[2px] bg-yellow-400 shadow-[0_0_10px_#facc15]"
                    />
                </div>

                {/* TEXT */}
                <p className="text-gray-400 mt-6 text-sm">
                    Đưa mã QR vào khung để quét
                </p>

            </div>

            {/* ACTIONS */}
            <div className="p-5">

                {/* DEMO BUTTON */}
                <button
                    onClick={() => {
                        setReceiver("0.0.1234"); // fake address
                        setScreen("send");
                    }}
                    className="w-full bg-yellow-400 text-black py-3 rounded-xl font-medium"
                >
                    Tiếp tục (demo)
                </button>

                {/* CANCEL */}
                <button
                    onClick={() => setScreen("send")}
                    className="w-full mt-3 text-gray-400"
                >
                    Huỷ
                </button>

            </div>

        </div>
    );
}