import { useState } from "react";
import { useMarket } from "@/hooks/useMarket";
import { formatPrice } from "@/lib/format";
import { Bitcoin } from "lucide-react";

type Tab = "limit" | "market" | "conditional";

export const TradePanel = ({ symbol }: { symbol: string }) => {
    const [side, setSide] = useState<"buy" | "sell">("buy");
    const [tab, setTab] = useState<Tab>("limit");
    const [price, setPrice] = useState("");
    const [qty, setQty] = useState("");

    const { data } = useMarket([symbol]);
    const market = data?.[0];
    const last = market ? formatPrice(market.lastPrice) : "—";

    const orderValue =
        price && qty ? (Number(price) * Number(qty)).toFixed(2) : "0";

    return (
        <div className="flex h-full flex-col p-3">
            <div className="mb-3 grid grid-cols-2 gap-1 rounded-lg bg-zinc-900 p-1">
                <button
                    onClick={() => setSide("buy")}
                    className={`rounded-md py-1.5 text-xs font-semibold transition ${side === "buy"
                            ? "bg-lime-300/90 text-zinc-950"
                            : "text-zinc-400 hover:text-white"
                        }`}
                >
                    Buy
                </button>
                <button
                    onClick={() => setSide("sell")}
                    className={`rounded-md py-1.5 text-xs font-semibold transition ${side === "sell"
                            ? "bg-red-400/90 text-zinc-950"
                            : "text-zinc-400 hover:text-white"
                        }`}
                >
                    Sell
                </button>
            </div>

            <div className="mb-3 flex gap-1">
                {(["limit", "market", "conditional"] as Tab[]).map((t) => (
                    <button
                        key={t}
                        onClick={() => setTab(t)}
                        className={`rounded-md px-2 py-1 text-[11px] capitalize ${tab === t
                                ? "bg-zinc-800 text-white"
                                : "text-zinc-500 hover:text-zinc-300"
                            }`}
                    >
                        {t}
                    </button>
                ))}
            </div>

            <div className="mb-1 flex justify-between text-[10px] text-zinc-500">
                <span>Balance</span>
                <span className="text-lime-400">Mid · BBO</span>
            </div>

            <label className="mb-2 block rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2">
                <span className="text-[10px] text-zinc-500">Price</span>
                <div className="flex items-center justify-between">
                    <input
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder={last}
                        className="w-full bg-transparent font-mono text-sm text-white outline-none placeholder:text-zinc-600"
                    />
                    <span className="text-[10px] text-zinc-500">🇺🇸</span>
                </div>
            </label>

            <label className="mb-2 block rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2">
                <span className="text-[10px] text-zinc-500">Quantity</span>
                <div className="flex items-center justify-between">
                    <input
                        value={qty}
                        onChange={(e) => setQty(e.target.value)}
                        placeholder="0"
                        className="w-full bg-transparent font-mono text-sm text-white outline-none placeholder:text-zinc-600"
                    />
                    <Bitcoin className="h-4 w-4 text-amber-400" />
                </div>
            </label>

            <input
                type="range"
                min={0}
                max={100}
                className="mb-2 w-full accent-lime-400"
            />
            <div className="mb-3 flex justify-between text-[10px] text-zinc-500">
                <span>0</span>
                <span>100%</span>
            </div>

            <div className="mb-3 rounded-lg border border-zinc-800 bg-zinc-900/60 px-3 py-2">
                <span className="text-[10px] text-zinc-500">Order Value</span>
                <p className="font-mono text-sm text-white">${orderValue}</p>
            </div>

            <button className="mb-2 w-full rounded-lg bg-zinc-950 py-2 text-xs font-semibold text-white ring-1 ring-zinc-700 hover:bg-zinc-900">
                Sign up to trade
            </button>
            <button className="w-full rounded-lg bg-zinc-800 py-2 text-xs font-semibold text-zinc-200 hover:bg-zinc-700">
                Log in to trade
            </button>
        </div>
    );
};
