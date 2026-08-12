import { useState } from "react";

import Home from "./components/Home";
import Scan from "./components/Scan";
import Send from "./components/Send";
import Confirm from "./components/Confirm";
import Success from "./components/Success";
import NFT from "./components/NFT";
import Staking from "./components/Staking";
import Receive from "./components/Receive";
import BuySell from "./components/buysell";
import BottomNav from "./components/BottomNav";
import AddToken from "./components/AddToken";
import Dapp from "./components/Dapp";
import History from "./components/History";
import NFTMarket from "./components/NFTMarket";
import Swap from "./components/Swap";

export default function App() {
  const [screen, setScreen] = useState("home");
  const [tradeTab, setTradeTab] = useState("buy");

  const [receiver, setReceiver] = useState("");
  const [amount, setAmount] = useState("");

  const resetTransaction = () => {
    setReceiver("");
    setAmount("");
  };

  return (
    <div className="h-screen bg-[#0f172a] text-white flex flex-col overflow-hidden">

      {/* MAIN CONTENT */}
      <div className="flex-1 overflow-y-auto pb-[90px]">

        {screen === "home" && (
          <Home setScreen={setScreen} setTradeTab={setTradeTab} />
        )}

        {screen === "scan" && (
          <Scan setScreen={setScreen} setReceiver={setReceiver} />
        )}

        {screen === "send" && (
          <Send
            setScreen={setScreen}
            receiver={receiver}
            setReceiver={setReceiver}
            setAmount={setAmount}
          />
        )}

        {screen === "confirm" && (
          <Confirm
            setScreen={setScreen}
            receiver={receiver}
            amount={amount}
          />
        )}

        {screen === "success" && (
          <Success
            setScreen={(next) => {
              if (next === "home") resetTransaction();
              setScreen(next);
            }}
            receiver={receiver}
            amount={amount}
          />
        )}

        {screen === "receive" && <Receive setScreen={setScreen} />}

        {screen === "nft" && <NFT setScreen={setScreen} />}

        {screen === "nftmarket" && (
          <NFTMarket setScreen={setScreen} />
        )}

        {screen === "staking" && (
          <Staking setScreen={setScreen} />
        )}

        {screen === "swap" && (
          <Swap setScreen={setScreen} />
        )}

        {screen === "dapp" && (
          <Dapp setScreen={setScreen} />
        )}

        {screen === "history" && (
          <History setScreen={setScreen} />
        )}

        {screen === "addToken" && (
          <AddToken setScreen={setScreen} />
        )}

        {screen === "trade" && (
          <BuySell
            setScreen={setScreen}
            tab={tradeTab}
            setTab={setTradeTab}
          />
        )}

      </div>

      {/* BOTTOM NAV */}
      <BottomNav setScreen={setScreen} screen={screen} />

    </div>
  );
}