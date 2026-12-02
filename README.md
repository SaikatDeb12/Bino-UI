# bun-react-tailwind-shadcn-template

A React + Tailwind + shadcn/ui crypto trading app built on Bun, featuring a markets list, live candlestick charts, and an order book powered by Binance's public API.

![](https://res.cloudinary.com/ddbv7hbgn/image/upload/v1796236381/Screenshot_2026-12-02_235453_no9o9n.png)
![](https://res.cloudinary.com/ddbv7hbgn/image/upload/v1796236381/Screenshot_2026-12-02_235508_wn0wos.png)
![](https://res.cloudinary.com/ddbv7hbgn/image/upload/v1796236381/Screenshot_2026-12-02_235527_pa46l5.png)
![](https://res.cloudinary.com/ddbv7hbgn/image/upload/v1796236381/Screenshot_2026-12-02_235736_h98glf.png)
![](https://res.cloudinary.com/ddbv7hbgn/image/upload/v1796236381/Screenshot_2026-12-02_235756_xry2dt.png)

## Setup

To install dependencies:

```bash
bun install
```

To start a development server:

```bash
bun dev
```

To run for production:

```bash
bun start
```

To type check:

```bash
bun check
```

Run `bun fmt` to format the code.

## Stack

- **React** + **React Router**
- **Tailwind CSS** + **shadcn/ui**
- **TanStack Query** for data fetching
- **lightweight-charts** for candlesticks
- **Binance public API** for market, kline, and order book data

This project was created using `bun init` in bun v1.4.4. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
