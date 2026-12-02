import { useEffect, useRef, useState } from "react";
import {
    CandlestickSeries,
    createChart,
    type IChartApi,
    type ISeriesApi,
} from "lightweight-charts";
import { useKlines, type Interval } from "@/hooks/useKlines";
import { BarChart2, Maximize2, Camera, RotateCcw } from "lucide-react";

const INTERVALS: Interval[] = ["1m", "5m", "15m", "1h", "4h", "1d"];

export default function PriceChart({ symbol }: { symbol: string }) {
    const [activeInterval, setActiveInterval] = useState<Interval>("1m");
    const {
        data: candles,
        isPending,
        error,
    } = useKlines(symbol, activeInterval);

    const containerRef = useRef<HTMLDivElement | null>(null);
    const chartRef = useRef<IChartApi | null>(null);
    const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);
    const lastFitInterval = useRef<Interval | null>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const chart = createChart(container, {
            autoSize: true,
            layout: {
                background: { color: "transparent" },
                textColor: "#a1a1aa",
            },
            grid: {
                vertLines: { color: "#27272a" },
                horzLines: { color: "#27272a" },
            },
            timeScale: {
                timeVisible: true,
                secondsVisible: false,
                borderColor: "#27272a",
            },
            rightPriceScale: { borderColor: "#27272a" },
        });

        chartRef.current = chart;
        seriesRef.current = chart.addSeries(CandlestickSeries, {
            upColor: "#b5ed83",
            wickUpColor: "#b5ed83",
            downColor: "#f87171",
            wickDownColor: "#f87171",
            borderVisible: false,
        });

        return () => {
            chart.remove();
            chartRef.current = null;
            seriesRef.current = null;
        };
    }, []);

    useEffect(() => {
        if (!candles || !seriesRef.current) return;
        seriesRef.current.setData(candles);

        if (lastFitInterval.current !== activeInterval) {
            chartRef.current?.timeScale().fitContent();
            lastFitInterval.current = activeInterval;
        }
    }, [candles, activeInterval]);

    return (
        <div className="flex h-full flex-col">
            <div className="flex flex-wrap items-center gap-2 border-b border-zinc-800 px-3 py-2">
                <span className="flex items-center gap-1 rounded-md bg-zinc-800 px-2 py-1 text-[11px] text-zinc-300">
                    <BarChart2 className="h-3 w-3" /> Chart
                </span>
                <button className="rounded-md px-2 py-1 text-[11px] text-zinc-500 hover:text-zinc-300">
                    Depth
                </button>
                <button className="rounded-md px-2 py-1 text-[11px] text-zinc-500 hover:text-zinc-300">
                    Margin
                </button>
                <button className="rounded-md px-2 py-1 text-[11px] text-zinc-500 hover:text-zinc-300">
                    Market Info
                </button>

                <div className="mx-2 h-4 w-px bg-zinc-800" />

                {INTERVALS.map((i) => (
                    <button
                        key={i}
                        onClick={() => setActiveInterval(i)}
                        className={`rounded px-2 py-1 text-[11px] ${i === activeInterval
                                ? "bg-lime-300/90 text-zinc-950"
                                : "text-zinc-500 hover:text-zinc-300"
                            }`}
                    >
                        {i}
                    </button>
                ))}

                <div className="ml-auto flex items-center gap-1 text-zinc-500">
                    <Maximize2 className="h-3.5 w-3.5 cursor-pointer hover:text-zinc-300" />
                    <Camera className="h-3.5 w-3.5 cursor-pointer hover:text-zinc-300" />
                    <RotateCcw className="h-3.5 w-3.5 cursor-pointer hover:text-zinc-300" />
                </div>
            </div>

            {isPending && (
                <p className="px-3 py-2 text-xs text-zinc-500">
                    Loading chart…
                </p>
            )}
            {error && (
                <p role="alert" className="px-3 py-2 text-xs text-red-400">
                    {error.message}
                </p>
            )}

            <div
                ref={containerRef}
                className="w-full"
                style={{ height: 480 }}
            />
        </div>
    );
}
