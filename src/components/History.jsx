export default function History({ setScreen }) {
    return (
        <div className="min-h-screen bg-[#0f172a] text-white p-4">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
                <p className="text-lg font-semibold">Lịch sử giao dịch</p>
                <button onClick={() => setScreen("home")}>✖</button>
            </div>

            {/* LIST */}
            <div className="space-y-3">

                <div className="bg-[#1e293b] p-4 rounded-xl">
                    <p className="text-green-400 font-medium">
                        +100,000 đ
                    </p>
                    <p className="text-xs text-gray-400">
                        Nhận từ Anh Nam
                    </p>
                </div>

                <div className="bg-[#1e293b] p-4 rounded-xl">
                    <p className="text-red-400 font-medium">
                        -50,000 đ
                    </p>
                    <p className="text-xs text-gray-400">
                        Chuyển Minh Anh
                    </p>
                </div>

            </div>

        </div>
    );
}