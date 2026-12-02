import { useOrderbook, type Order } from "@/hooks/useOrderbook";
import { formatPrice } from "@/lib/format";

const formatQuantity = (quantity: string) =>
    Number(quantity).toLocaleString(undefined, {
        maximumFractionDigits: 5,
    });

type RowProps = {
    order: Order;
    side: "ask" | "bid";
    depthPct: number;
    maxTotal: number;
};

const Row = ({ order, side, depthPct, maxTotal }: RowProps) => {
    const [price, qty] = order;
    const total = Number(price) * Number(qty);
    const isAsk = side === "ask";

    return (
        <div className="relative grid grid-cols-3 px-3 py-[3px] text-[11px] font-mono">
            <div
                className={`absolute inset-y-0 right-0 ${isAsk ? "bg-red-500/10" : "bg-lime-500/10"
                    }`}
                style={{ width: `${(Number(qty) / maxTotal) * 100}%` }}
            />
            <span
                className={`relative z-10 ${isAsk ? "text-red-400" : "text-lime-400"
                    }`}
            >
                {formatPrice(price)}
            </span>
            <span className="relative z-10 text-right text-zinc-300">
                {formatQuantity(qty)}
            </span>
            <span className="relative z-10 text-right text-zinc-500">
                {total.toLocaleString(undefined, {
                    maximumFractionDigits: 2,
                })}
            </span>
        </div>
    );
};

export const Orderbook = ({ symbol }: { symbol: string }) => {
    const { data, isPending, error } = useOrderbook(symbol);

    const asks = data?.asks ?? [];
    const bids = data?.bids ?? [];

    const bestAsk = asks[0]?.[0];
    const bestBid = bids[0]?.[0];
    const spread =
        bestAsk && bestBid ? Number(bestAsk) - Number(bestBid) : null;

    const maxAsk = Math.max(...asks.map(([, q]) => Number(q)), 1);
    const maxBid = Math.max(...bids.map(([, q]) => Number(q)), 1);

    const baseAsset = symbol.replace(/USDT$/, "");

    return (
        <div className="flex h-full flex-col">
            <div className="flex items-center justify-between border-b border-zinc-800 px-3 py-2">
                <h2 className="text-xs font-semibold text-zinc-300">
                    Order Book
                </h2>
                <span className="text-[10px] text-zinc-500">
                    {baseAsset}/USDT
                </span>
            </div>

            <div className="grid grid-cols-3 px-3 py-1.5 text-[10px] uppercase tracking-wide text-zinc-500">
                <span>Price</span>
                <span className="text-right">Size ({baseAsset})</span>
                <span className="text-right">Total</span>
            </div>

            {isPending && (
                <p className="px-3 py-4 text-center text-xs text-zinc-500">
                    Loading…
                </p>
            )}
            {error && (
                <p className="px-3 py-4 text-center text-xs text-red-400">
                    {error.message}
                </p>
            )}

            {data && (
                <div className="flex-1 overflow-hidden">
                    {/* Asks (reversed so best ask is at bottom) */}
                    <div className="flex flex-col">
                        {[...asks].reverse().map((o) => (
                            <Row
                                key={`ask-${o[0]}`}
                                order={o}
                                side="ask"
                                depthPct={0}
                                maxTotal={maxAsk}
                            />
                        ))}
                    </div>

                    <div className="my-1 flex items-center justify-between border-y border-zinc-800 bg-zinc-900/60 px-3 py-1.5">
                        <span className="font-mono text-sm font-semibold text-lime-400">
                            {bestBid ? formatPrice(bestBid) : "—"}
                        </span>
                        {spread != null && (
                            <span className="text-[10px] text-zinc-500">
                                Spread {formatPrice(spread)}
                            </span>
                        )}
                    </div>

                    <div className="flex flex-col">
                        {bids.map((o) => (
                            <Row
                                key={`bid-${o[0]}`}
                                order={o}
                                side="bid"
                                depthPct={0}
                                maxTotal={maxBid}
                            />
                        ))}
                    </div>
                </div>
            )}

            <div className="mt-auto flex items-center gap-2 border-t border-zinc-800 px-3 py-2">
                <div className="flex h-1.5 flex-1 overflow-hidden rounded-full bg-red-500/30">
                    <div className="w-[53%] bg-lime-400" />
                </div>
                <span className="text-[10px] text-lime-400">53%</span>
                <span className="text-[10px] text-red-400">47%</span>
            </div>
        </div>
    );
};
