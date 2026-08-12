import { motion } from "framer-motion";
import {
    Home,
    Repeat,
    Gift,
    Globe,
    PiggyBank
} from "lucide-react";

export default function BottomNav({ setScreen, screen }) {
    const navItems = [
        { key: "home", label: "Tài sản", icon: Home },
        { key: "swap", label: "Swap", icon: Repeat },
        { key: "nft", label: "Sưu tập", icon: Gift },
        { key: "dapp", label: "Khám phá", icon: Globe },
        { key: "staking", label: "Tích luỹ", icon: PiggyBank },
    ];

    return (
        <div className="fixed bottom-0 left-0 w-full z-50">

            {/* NAV CONTAINER */}
            <div className="bg-[#020617]/85 backdrop-blur-xl border-t border-white/10 shadow-[0_-8px_30px_rgba(0,0,0,0.6)] rounded-t-2xl">

                {/* INNER */}
                <div className="grid grid-cols-5 pt-2 pb-4">

                    {navItems.map((item) => {
                        const isActive = screen === item.key;
                        const Icon = item.icon;

                        return (
                            <button
                                key={item.key}
                                onClick={() => setScreen(item.key)}
                                className="flex flex-col items-center justify-center relative py-2"
                            >

                                {/* ACTIVE GLOW */}
                                {isActive && (
                                    <motion.div
                                        layoutId="nav-pill"
                                        className="absolute inset-0 mx-2 rounded-2xl bg-gradient-to-r from-indigo-500/20 to-purple-500/20 blur-lg"
                                    />
                                )}

                                {/* ICON */}
                                <motion.div
                                    animate={{
                                        scale: isActive ? 1.15 : 1,
                                        y: isActive ? -3 : 0
                                    }}
                                    transition={{ type: "spring", stiffness: 300 }}
                                    className={`relative z-10 ${isActive
                                            ? "text-yellow-400"
                                            : "text-gray-400"
                                        }`}
                                >
                                    <Icon size={22} />
                                </motion.div>

                                {/* LABEL */}
                                <span
                                    className={`text-[11px] mt-1 relative z-10 ${isActive
                                            ? "text-white font-medium"
                                            : "text-gray-500"
                                        }`}
                                >
                                    {item.label}
                                </span>

                                {/* DOT */}
                                {isActive && (
                                    <motion.div
                                        layoutId="dot"
                                        className="absolute bottom-1 w-1 h-1 bg-yellow-400 rounded-full"
                                    />
                                )}
                            </button>
                        );
                    })}

                </div>

                {/* SAFE AREA (IMPORTANT FOR MOBILE) */}
                <div className="h-2 bg-transparent" />

            </div>
        </div>
    );
}