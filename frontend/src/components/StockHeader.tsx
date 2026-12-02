import { useMarket } from "@/hooks/useMarket";
import { formatPair, formatPrice } from "@/lib/format";
import { Star, ChevronDown } from "lucide-react";

const formatVolume = (value: string) =>
    Number(value).toLocaleString(undefined, { maximumFractionDigits: 2 });

const Metric = ({
    label,
    value,
    colored,
}: {
    label: string;
    value: string;
    colored?: "up" | "down";
}) => (
    <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-wide text-zinc-500">
            {label}
        </span>
        <span
            className={`font-mono text-xs ${colored === "up"
                    ? "text-lime-400"
                    : colored === "down"
                        ? "text-red-400"
                        : "text-zinc-200"
                }`}
        >
            {value}
        </span>
    </div>
);

export default function StockHeader({ symbol }: { symbol: string }) {
    const { data, isPending, error } = useMarket([symbol]);
    const market = data?.[0];
    const change = Number(market?.priceChangePercent ?? 0);
    const isPositive = change >= 0;
    const base = symbol.replace(/USDT$/, "");

    return (
        <header className="rounded-2xl border border-zinc-800 bg-zinc-900/40 px-4 py-3 backdrop-blur-xl">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
                {/* Pair */}
                <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-lime-300 text-xs font-bold text-zinc-950">
                        {base.slice(0, 2)}
                    </div>
                    <div>
                        <div className="flex items-center gap-1.5">
                            <h1 className="text-sm font-semibold text-white">
                                {formatPair(symbol)}
                            </h1>
                            <span className="rounded bg-zinc-800 px-1 text-[10px] font-medium text-zinc-400">
                                8x
                            </span>
                            <ChevronDown className="h-3 w-3 text-zinc-500" />
                            <Star className="ml-1 h-3 w-3 text-zinc-600" />
                        </div>
                    </div>
                </div>

                {isPending && <p className="text-xs text-zinc-500">Loading…</p>}
                {error && (
                    <p role="alert" className="text-xs text-red-400">
                        {error.message}
                    </p>
                )}
                {market && (
                    <>
                        <div className="flex items-baseline gap-2">
                            <span
                                className={`font-mono text-lg font-semibold ${isPositive
                                        ? "text-lime-400"
                                        : "text-red-400"
                                    }`}
                            >
                                {formatPrice(market.lastPrice)}
                            </span>
                            <span
                                className={`font-mono text-xs ${isPositive
                                        ? "text-lime-400"
                                        : "text-red-400"
                                    }`}
                            >
                                {Number(market.priceChange) >= 0 ? "+" : ""}
                                {market.priceChange} ({change >= 0 ? "+" : ""}
                                {change.toFixed(2)}%)
                            </span>
                        </div>

                        <div className="ml-auto flex flex-wrap items-center gap-x-6 gap-y-2">
                            <Metric
                                label="24H High"
                                value={formatPrice(market.highPrice)}
                            />
                            <Metric
                                label="24H Low"
                                value={formatPrice(market.lowPrice)}
                            />
                            <Metric
                                label="24H Volume (USD)"
                                value={formatVolume(market.quoteVolume)}
                            />
                        </div>
                    </>
                )}
            </div>
        </header>
    );
}
