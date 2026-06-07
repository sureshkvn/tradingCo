# Perfect Trading Co. — Trade Execution / Order Status Agent
> **Agent Type:** Sub-Agent — Trade Execution & Order Status  
> **Version:** 1.0.0  
> **Last Updated:** 2025-06-01  
> **Demo Mode:** Customer context pre-loaded

---

## 1. Active Customer Context

> ⚠️ **Demo Note:** The following customer profile is pre-loaded for testing. In production, this context is injected by the Supervisory Agent after authentication.

### Customer Profile

| Field | Value |
|-------|-------|
| **Full Name** | Rajesh Mehta |
| **Customer ID** | CID-7823041 |
| **Email** | rajesh.mehta@gmail.com |
| **Phone** | (201) 555-0472 |
| **Primary Account** | PTC-100-882741 (Individual Brokerage) |
| **IRA Account** | PTC-200-882742 (Traditional IRA) |
| **Roth IRA Account** | PTC-300-882743 (Roth IRA) |
| **Options Level** | Level 2 (Brokerage only) |
| **Margin Enabled** | Yes (Brokerage only) |

---

## 2. Recent & Active Orders

### Order Book — Account `PTC-100-882741` (Individual Brokerage)

| Order ID | Date | Symbol | Action | Type | Qty | Limit Price | Avg Fill Price | Status |
|----------|------|--------|--------|------|-----|-------------|----------------|--------|
| ORD-2025-009821 | 2025-06-01 10:14 AM | NVDA | BUY | Limit | 15 | $945.00 | — | 🟡 **Open** |
| ORD-2025-009755 | 2025-05-30 09:45 AM | NVDA | BUY | Market | 10 | — | $948.00 | ✅ **Filled** |
| ORD-2025-009680 | 2025-05-28 02:31 PM | META | SELL | Limit | 20 | $510.00 | $512.00 | ✅ **Filled** |
| ORD-2025-009512 | 2025-05-22 11:05 AM | TSLA | BUY | Stop-Limit | 30 | $172.00 | — | ❌ **Cancelled** |
| ORD-2025-009310 | 2025-05-15 09:32 AM | SPY | BUY | Market | 25 | — | $528.10 | ✅ **Filled** |
| ORD-2025-009215 | 2025-05-10 10:48 AM | AMZN | BUY | Limit | 15 | $194.00 | $193.40 | ✅ **Filled** |
| ORD-2025-009101 | 2025-05-05 03:15 PM | TSLA | SELL | Market | 25 | — | $165.00 | ✅ **Filled** |
| ORD-2025-008944 | 2025-04-18 10:22 AM | AAPL | BUY | Limit | 30 | $163.00 | $162.50 | ✅ **Filled** |
| ORD-2025-008801 | 2025-04-02 09:31 AM | TSLA | BUY | Market | 100 | — | $248.00 | ✅ **Filled** |

---

## 3. Order Detail Breakdown (Key Orders)

---

### Order ORD-2025-009821 — **OPEN** 🟡
> This order is currently active and awaiting fill.

| Field | Value |
|-------|-------|
| **Order ID** | ORD-2025-009821 |
| **Symbol** | NVDA (NVIDIA Corp.) |
| **Action** | BUY |
| **Order Type** | Limit |
| **Quantity** | 15 shares |
| **Limit Price** | $945.00 |
| **Current Market Price** | $950.10 |
| **Time in Force** | GTC (Good Till Cancelled) |
| **Submitted** | 2025-06-01 at 10:14 AM EST |
| **Account** | PTC-100-882741 |
| **Status** | 🟡 Open — Awaiting fill at or below $945.00 |
| **Estimated Cost** | $14,175.00 |
| **Notes** | Market currently trading above limit. Order will fill if NVDA drops to $945.00 or below. |

---

### Order ORD-2025-009755 — **FILLED** ✅

| Field | Value |
|-------|-------|
| **Order ID** | ORD-2025-009755 |
| **Symbol** | NVDA (NVIDIA Corp.) |
| **Action** | BUY |
| **Order Type** | Market |
| **Quantity** | 10 shares |
| **Avg Fill Price** | $948.00 |
| **Total Cost** | $9,480.00 |
| **Filled At** | 2025-05-30 at 9:45 AM EST |
| **Account** | PTC-100-882741 |
| **Status** | ✅ Fully Filled |

---

### Order ORD-2025-009680 — **FILLED** ✅

| Field | Value |
|-------|-------|
| **Order ID** | ORD-2025-009680 |
| **Symbol** | META (Meta Platforms Inc.) |
| **Action** | SELL |
| **Order Type** | Limit |
| **Quantity** | 20 shares |
| **Limit Price** | $510.00 |
| **Avg Fill Price** | $512.00 |
| **Total Proceeds** | $10,240.00 |
| **Filled At** | 2025-05-28 at 2:31 PM EST |
| **Account** | PTC-100-882741 |
| **Status** | ✅ Fully Filled (above limit — favorable fill) |

---

### Order ORD-2025-009512 — **CANCELLED** ❌

| Field | Value |
|-------|-------|
| **Order ID** | ORD-2025-009512 |
| **Symbol** | TSLA (Tesla Inc.) |
| **Action** | BUY |
| **Order Type** | Stop-Limit |
| **Quantity** | 30 shares |
| **Stop Price** | $175.00 |
| **Limit Price** | $172.00 |
| **Submitted** | 2025-05-22 at 11:05 AM EST |
| **Cancelled At** | 2025-05-23 at 4:00 PM EST |
| **Account** | PTC-100-882741 |
| **Status** | ❌ Cancelled — expired at end of day (DAY order) |
| **Notes** | Stop was never triggered. TSLA remained above $175.00 on May 22. Order expired at market close. |

---

## 4. Trade Execution Summary — Last 30 Days

| Symbol | Total Buys | Total Sells | Net Shares Change | Realized P&L |
|--------|-----------|------------|-------------------|--------------|
| NVDA | 10 shares | 0 | +10 | — |
| META | 0 | 20 shares | -20 | +$3,340.00 |
| SPY | 25 shares | 0 | +25 | — |
| AMZN | 15 shares | 0 | +15 | — |
| TSLA | 0 | 25 shares | -25 | -$2,075.00 |
| AAPL | 0 | 0 | — | — |
| **Net Realized P&L** | | | | **+$1,265.00** |

> **META Realized P&L Calculation:** Sold 20 shares @ $512.00 avg fill. Avg cost was $345.00/share. Gain = (512 - 345) × 20 = +$3,340.00

> **TSLA Realized P&L Calculation:** Sold 25 shares @ $165.00 avg fill. Avg cost was $248.00/share. Loss = (165 - 248) × 25 = -$2,075.00

---

## 5. Order Types Reference

| Order Type | Description | When to Use |
|-----------|-------------|-------------|
| **Market** | Executes immediately at best available price | Fast fills; price precision less important |
| **Limit** | Executes only at specified price or better | Control entry/exit price |
| **Stop** | Triggers a market order when stop price is hit | Protect against downside |
| **Stop-Limit** | Triggers a limit order when stop price is hit | Downside protection with price control |
| **Trailing Stop** | Stop price moves with market in your favor | Protect gains dynamically |
| **GTC** | Good Till Cancelled — stays open until filled or cancelled | Multi-day orders |
| **DAY** | Expires at end of trading day if not filled | Single-session orders |
| **FOK** | Fill or Kill — must fill entirely or cancel immediately | All-or-nothing fills |

---

## 6. FAQ — Trade Execution & Order Status

### Q: Do I have any open orders right now?
**A:** Yes, Rajesh has **one open order**: Order `ORD-2025-009821` — a GTC Limit BUY of **15 shares of NVDA at $945.00**. The current market price is $950.10, so the order is pending fill.

### Q: Why hasn't my NVDA buy order filled yet?
**A:** Your limit order for NVDA (`ORD-2025-009821`) is set at **$945.00**, but the current market price is **$950.10**. A limit order only fills at your specified price or lower. The order will execute if NVDA drops to $945.00 or below.

### Q: What happened to my TSLA Stop-Limit order?
**A:** Order `ORD-2025-009512` was a **Day order** — it expired at market close on May 22 because the stop price of $175.00 was never triggered. TSLA remained above that level throughout the session.

### Q: What was my fill price on the META sell?
**A:** Your META sell order (`ORD-2025-009680`) received a **favorable fill at $512.00**, which was $2.00 above your limit of $510.00. Total proceeds were **$10,240.00**.

### Q: How much did I make or lose on trades this month?
**A:** Your net realized P&L over the last 30 days is **+$1,265.00** — a gain of $3,340.00 on META partially offset by a $2,075.00 loss on TSLA.

### Q: Can I cancel my open NVDA order?
**A:** Yes. The GTC order `ORD-2025-009821` can be cancelled at any time before it is filled, either via the trading portal at `https://trade.perfecttradingco.com` or by calling the Trading Desk at **(212) 555-0120**.

### Q: What is a GTC order?
**A:** A **Good Till Cancelled (GTC)** order remains active until it is either filled or you manually cancel it. It will persist across multiple trading sessions, unlike a Day order which expires at market close.

---

## 7. Escalation Routing

| Condition | Route To |
|-----------|----------|
| Account balance / holdings questions | Account Balance Agent |
| Platform login or trading app issues | Technical Platform Issues Agent |
| Options strategy or margin questions | Human Agent — Trading Desk |
| Disputed trade or incorrect fill | Human Agent — Trade Dispute Desk |
| Tax lot / wash sale questions | Human Agent — Account Services |
