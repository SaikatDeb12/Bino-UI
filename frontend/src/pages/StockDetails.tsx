import { Orderbook } from "@/components/Orderbook";
import PriceChart from "@/components/PriceChart";
import StockHeader from "@/components/StockHeader";
import { NavbarMini } from "@/components/NavbarMini";
import { useParams, Link } from "react-router";
import { ArrowLeft } from "lucide-react";
import { TradePanel } from "@/components/TradePanel";

export default function StockDetails() {
    const { stockId } = useParams();
    const symbol = (stockId ?? "").toUpperCase();

    if (!symbol) {
        return <p className="p-8 text-white">Invalid stock symbol.</p>;
    }

    return (
        <div className="min-h-screen bg-zinc-950 text-zinc-100">
            <NavbarMini />

            <main className="mx-auto max-w-[1600px] px-3 py-4 sm:px-4 lg:px-6">
                <Link
                    to="/stocks"
                    className="mb-3 inline-flex items-center gap-1.5 text-xs text-zinc-400 hover:text-lime-400"
                >
                    <ArrowLeft className="h-3.5 w-3.5" />
                    Back to Markets
                </Link>

                <StockHeader symbol={symbol} />

                <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-12">
                    {/* Left: Chart */}
                    <section className="lg:col-span-7 xl:col-span-8 rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-xl">
                        <PriceChart symbol={symbol} />
                    </section>

                    {/* Middle: Orderbook */}
                    <section className="lg:col-span-5 xl:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-xl">
                        <Orderbook symbol={symbol} />
                    </section>

                    {/* Right: Trade panel */}
                    <section className="lg:col-span-12 xl:col-span-2 rounded-2xl border border-zinc-800 bg-zinc-900/40 backdrop-blur-xl">
                        <TradePanel symbol={symbol} />
                    </section>
                </div>
            </main>
        </div>
    );
}
