import { motion } from "framer-motion";
import qrImage from "../assets/qr.png";

export default function Receive({ setScreen }) {

    const address = "0.0.10375458-vaxkt";

    return (
        <div className="min-h-screen bg-[#0f172a] text-white flex flex-col justify-between px-4 py-6 pb-28">

            {/* TOP CONTENT */}
            <div className="flex flex-col items-center">

                {/* TITLE */}
                <h1 className="text-xl font-semibold">
                    Nhận tiền
                </h1>

                <p className="text-gray-400 text-sm mt-1">
                    Đưa mã này cho người gửi
                </p>

                {/* QR */}
                <motion.img
                    src={qrImage}
                    alt="QR nhận tiền"
                    className="w-56 h-56 mt-6 rounded-2xl border-4 border-indigo-500 shadow-[0_0_20px_#6366f1]"
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                />

                {/* ADDRESS */}
                <div className="mt-6 text-center bg-white/5 px-4 py-3 rounded-xl w-full">
                    <p className="text-gray-400 text-sm">
                        Địa chỉ ví
                    </p>

                    <p className="mt-1 font-medium break-all">
                        {address}
                    </p>
                </div>

                {/* ACTION BUTTONS */}
                <div className="flex gap-3 mt-5 w-full">

                    {/* COPY */}
                    <button
                        onClick={() => {
                            navigator.clipboard.writeText(address);
                            alert("Đã copy địa chỉ ví ✅");
                        }}
                        className="flex-1 bg-white text-black py-2 rounded-xl"
                    >
                        Copy
                    </button>

                    {/* SHARE */}
                    <button
                        className="flex-1 bg-indigo-500 py-2 rounded-xl"
                    >
                        Chia sẻ
                    </button>

                </div>

            </div>

            {/* BOTTOM BUTTON */}
            <button
                onClick={() => setScreen("home")}
                className="w-full bg-[#1e293b] py-3 rounded-xl"
            >
                Xong
            </button>

        </div>
    );
}