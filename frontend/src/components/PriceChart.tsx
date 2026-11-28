import { useEffect, useRef, useState } from "react";

import {
    CandlestickSeries,
    createChart,
    type IChartApi,
    type ISeriesApi,
} from "lightweight-charts";

import { useKlines, type Interval } from "@/hooks/useKlines";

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

    // Create chart once
    useEffect(() => {
        const container = containerRef.current;

        if (!container) return;

        const chart = createChart(container, {
            autoSize: true,

            layout: {
                background: {
                    color: "#09090b",
                },
                textColor: "#a1a1aa",
            },

            grid: {
                vertLines: { color: "#27272a" },
                horzLines: { color: "#27272a" },
            },

            timeScale: {
                timeVisible: true,
                secondsVisible: false,
            },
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

    // update candle data
    useEffect(() => {
        if (!candles || !seriesRef.current) return;

        seriesRef.current.setData(candles);

        // fit chart only on initial load / interval change
        if (lastFitInterval.current !== activeInterval) {
            chartRef.current?.timeScale().fitContent();
            lastFitInterval.current = activeInterval;
        }
    }, [candles, activeInterval]);

    return (
        <section>
            <div>
                {INTERVALS.map((interval) => (
                    <button
                        key={interval}
                        type="button"
                        onClick={() => setActiveInterval(interval)}
                        aria-pressed={interval === activeInterval}
                    >
                        {interval}
                    </button>
                ))}
            </div>

            {isPending && <p>Loading chart...</p>}

            {error && <p role="alert">{error.message}</p>}

            <div
                ref={containerRef}
                style={{
                    width: "100%",
                    height: "420px",
                }}
            />
        </section>
    );
}
