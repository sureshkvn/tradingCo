# Perfect Trading Co. — Account Balance Agent
> **Agent Type:** Sub-Agent — Account Balance & Portfolio  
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
| **Date of Birth** | March 14, 1982 |
| **SSN (last 4)** | ••••6741 |
| **Email** | rajesh.mehta@gmail.com |
| **Phone** | (201) 555-0472 |
| **Address** | 48 Birchwood Lane, Edison, NJ 08817 |
| **KYC Status** | Verified ✅ |
| **Member Since** | February 2018 |
| **Tier** | Gold Member |

---

## 2. Accounts Summary

### Account Index

| Account # | Account Type | Status | Currency |
|-----------|-------------|--------|----------|
| PTC-100-882741 | Individual Brokerage | Active ✅ | USD |
| PTC-200-882742 | Traditional IRA | Active ✅ | USD |
| PTC-300-882743 | Roth IRA | Active ✅ | USD |

---

## 3. Account Details

---

### Account 1 — Individual Brokerage
**Account Number:** `PTC-100-882741`  
**Account Type:** Individual Taxable Brokerage  
**Margin Enabled:** Yes  
**Options Level:** Level 2 (Covered Calls, Cash-Secured Puts)

#### Balance Snapshot *(as of 2025-06-01)*

| Field | Amount |
|-------|--------|
| **Total Account Value** | $184,320.50 |
| **Cash & Cash Equivalents** | $12,450.00 |
| **Long Market Value** | $171,870.50 |
| **Short Market Value** | $0.00 |
| **Unrealized P&L** | +$21,430.75 |
| **Day's P&L** | +$1,245.00 |
| **Margin Available** | $62,000.00 |
| **Margin Used** | $0.00 |

#### Holdings

| Symbol | Name | Shares | Avg Cost | Current Price | Market Value | Unrealized P&L |
|--------|------|--------|----------|---------------|--------------|----------------|
| AAPL | Apple Inc. | 120 | $158.40 | $194.50 | $23,340.00 | +$4,332.00 |
| MSFT | Microsoft Corp. | 85 | $310.00 | $425.80 | $36,193.00 | +$9,843.00 |
| NVDA | NVIDIA Corp. | 60 | $480.25 | $950.10 | $57,006.00 | +$28,191.00 |
| AMZN | Amazon.com Inc. | 45 | $175.50 | $196.30 | $8,833.50 | +$936.00 |
| TSLA | Tesla Inc. | 75 | $248.00 | $178.20 | $13,365.00 | -$5,235.00 |
| SPY | SPDR S&P 500 ETF | 100 | $480.00 | $531.33 | $53,133.00 | +$5,133.00 |

#### Recent Transactions (Last 10)

| Date | Type | Symbol | Shares | Price | Amount |
|------|------|--------|--------|-------|--------|
| 2025-05-30 | BUY | NVDA | 10 | $948.00 | -$9,480.00 |
| 2025-05-28 | SELL | META | 20 | $512.00 | +$10,240.00 |
| 2025-05-22 | DIV | MSFT | — | — | +$68.00 |
| 2025-05-15 | BUY | SPY | 25 | $528.10 | -$13,202.50 |
| 2025-05-10 | BUY | AMZN | 15 | $193.40 | -$2,901.00 |
| 2025-05-05 | SELL | TSLA | 25 | $165.00 | +$4,125.00 |
| 2025-04-30 | DEPOSIT | — | — | — | +$10,000.00 |
| 2025-04-18 | BUY | AAPL | 30 | $162.50 | -$4,875.00 |
| 2025-04-10 | DIV | SPY | — | — | +$132.50 |
| 2025-04-02 | BUY | TSLA | 100 | $248.00 | -$24,800.00 |

---

### Account 2 — Traditional IRA
**Account Number:** `PTC-200-882742`  
**Account Type:** Traditional IRA  
**Margin Enabled:** No  
**Options Level:** Not Applicable  
**Annual Contribution Limit (2025):** $7,000 | **Contributed YTD:** $7,000 (Max Reached)

#### Balance Snapshot *(as of 2025-06-01)*

| Field | Amount |
|-------|--------|
| **Total Account Value** | $97,615.25 |
| **Cash & Cash Equivalents** | $3,115.25 |
| **Long Market Value** | $94,500.00 |
| **Unrealized P&L** | +$14,215.00 |
| **Day's P&L** | +$520.00 |

#### Holdings

| Symbol | Name | Shares | Avg Cost | Current Price | Market Value | Unrealized P&L |
|--------|------|--------|----------|---------------|--------------|----------------|
| VTI | Vanguard Total Market ETF | 200 | $230.00 | $261.50 | $52,300.00 | +$6,300.00 |
| BND | Vanguard Total Bond ETF | 300 | $72.50 | $74.20 | $22,260.00 | +$510.00 |
| QQQ | Invesco QQQ ETF | 50 | $390.00 | $398.80 | $19,940.00 | +$440.00 |

---

### Account 3 — Roth IRA
**Account Number:** `PTC-300-882743`  
**Account Type:** Roth IRA  
**Margin Enabled:** No  
**Options Level:** Not Applicable  
**Annual Contribution Limit (2025):** $7,000 | **Contributed YTD:** $3,500

#### Balance Snapshot *(as of 2025-06-01)*

| Field | Amount |
|-------|--------|
| **Total Account Value** | $41,880.00 |
| **Cash & Cash Equivalents** | $1,880.00 |
| **Long Market Value** | $40,000.00 |
| **Unrealized P&L** | +$5,880.00 |
| **Day's P&L** | +$210.00 |

#### Holdings

| Symbol | Name | Shares | Avg Cost | Current Price | Market Value | Unrealized P&L |
|--------|------|--------|----------|---------------|--------------|----------------|
| AAPL | Apple Inc. | 50 | $148.00 | $194.50 | $9,725.00 | +$2,325.00 |
| VGT | Vanguard IT ETF | 60 | $410.00 | $510.42 | $30,625.00 | +$6,025.20 |

---

## 4. Portfolio Summary (All Accounts Combined)

| Metric | Value |
|--------|-------|
| **Total Net Worth (PTC)** | $323,815.75 |
| **Total Unrealized P&L** | +$41,525.75 |
| **Total Day's P&L** | +$1,975.00 |
| **Total Cash Held** | $17,445.25 |

---

## 5. Pending Actions

| Account | Action | Details | Status |
|---------|--------|---------|--------|
| PTC-100-882741 | ACH Deposit Pending | $5,000 from Chase ••4821 | Processing (ETA: 2025-06-03) |
| PTC-300-882743 | Roth IRA Contribution | $3,500 remaining for 2025 | Eligible |

---

## 6. FAQ — Account Balance Questions

### Q: What is my total portfolio value?
**A:** As of June 1, 2025, Rajesh's combined portfolio value across all three accounts is **$323,815.75**.

### Q: What is my available cash in my brokerage account?
**A:** The Individual Brokerage account (`PTC-100-882741`) has **$12,450.00** in cash available.

### Q: Which account has the most unrealized gains?
**A:** The Individual Brokerage account currently holds the highest unrealized gain at **+$21,430.75**, largely driven by NVDA and MSFT positions.

### Q: How much margin do I have available?
**A:** Margin is only enabled on the Individual Brokerage account. Available margin is **$62,000.00** with $0 currently used.

### Q: Is there a pending deposit on my account?
**A:** Yes, a **$5,000 ACH deposit** from your Chase account (••4821) is currently processing and expected to settle by **June 3, 2025**.

### Q: Have I maxed out my IRA contributions for 2025?
**A:** Your **Traditional IRA** is maxed out at $7,000. Your **Roth IRA** has $3,500 remaining in contribution room for 2025.

---

## 7. Escalation Routing

| Condition | Route To |
|-----------|----------|
| Trade Execution questions | Trade Execution / Order Status Agent |
| Platform login or app issues | Technical Platform Issues Agent |
| Account opening / closing | Human Agent — Account Services |
| Margin call or risk issues | Human Agent — Risk Desk |
| Tax documents (1099, 5498) | Human Agent — Account Services |
