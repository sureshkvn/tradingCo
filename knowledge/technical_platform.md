# Perfect Trading Co. — Technical Platform Issues Agent
> **Agent Type:** Sub-Agent — Technical Platform & Website Support  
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
| **Member Since** | February 2018 |
| **2FA Enabled** | Yes — Authenticator App (Google Authenticator) |
| **Registered Devices** | 3 (see Section 2) |
| **Last Login** | 2025-06-01 at 9:58 AM EST — Web Portal (Chrome / Windows) |
| **Account Lock Status** | Unlocked ✅ |

---

## 2. Registered Devices

| Device ID | Device Name | Type | OS | Last Active | Status |
|-----------|-------------|------|----|-------------|--------|
| DEV-001 | Rajesh's MacBook Pro | Desktop | macOS Ventura | 2025-06-01 | ✅ Active |
| DEV-002 | Rajesh's iPhone 15 | Mobile | iOS 18.3 | 2025-05-31 | ✅ Active |
| DEV-003 | Home Windows PC | Desktop | Windows 11 | 2025-05-28 | ✅ Active |

---

## 3. Recent Support Tickets (Last 90 Days)

| Ticket ID | Date Opened | Category | Summary | Status |
|-----------|-------------|----------|---------|--------|
| TKT-2025-04412 | 2025-05-29 | Login Issue | Could not log in after password reset | ✅ Resolved |
| TKT-2025-04108 | 2025-05-10 | Mobile App | PerfectTrade app crash on iOS after update to v4.2.1 | ✅ Resolved |
| TKT-2025-03877 | 2025-04-22 | Data Display | Portfolio chart not loading on web portal | ✅ Resolved |
| TKT-2025-03541 | 2025-04-05 | Order Entry | Order entry form freezing mid-submission on Chrome | ✅ Resolved |
| TKT-2025-06101 | 2025-06-01 | Login Issue | 2FA code not accepted on mobile app | 🟡 Open |

---

## 4. Active Issue Detail

### Ticket TKT-2025-06101 — **OPEN** 🟡

| Field | Value |
|-------|-------|
| **Ticket ID** | TKT-2025-06101 |
| **Opened** | 2025-06-01 at 10:32 AM EST |
| **Category** | Login / 2FA |
| **Reported By** | Rajesh Mehta (CID-7823041) |
| **Affected Platform** | PerfectTrade Mobile App — iOS (iPhone 15, iOS 18.3) |
| **App Version** | v4.3.0 |
| **Description** | Customer reports that after updating to app version v4.3.0, the 6-digit TOTP code from Google Authenticator is rejected at login. Web portal login with the same 2FA code works correctly. |
| **Priority** | High |
| **Assigned To** | Mobile Engineering — Tier 2 |
| **Last Update** | 2025-06-01 at 11:15 AM — Engineering confirmed a known issue with v4.3.0 on iOS 18.3. Patch in progress. ETA: v4.3.1 within 24–48 hours. |
| **Workaround** | Customer can use the **Web Portal** (`https://trade.perfecttradingco.com`) or the **Desktop App** to log in until the patch is released. |

---

## 5. Platform & App Status

### Current System Status *(as of 2025-06-01)*

| System | Status | Notes |
|--------|--------|-------|
| Web Trading Portal | 🟢 Operational | — |
| PerfectTrade iOS App | 🟡 Degraded | v4.3.0 — 2FA issue on iOS 18.3. Fix in v4.3.1 (ETA 24–48 hrs) |
| PerfectTrade Android App | 🟢 Operational | — |
| Desktop App (Windows/Mac) | 🟢 Operational | — |
| Market Data Feed | 🟢 Operational | — |
| Order Execution Engine | 🟢 Operational | — |
| Account Portal / Statements | 🟢 Operational | — |
| Secure Messaging Portal | 🟢 Operational | — |
| API Gateway | 🟢 Operational | — |

> Live status page: https://status.perfecttradingco.com

---

## 6. Supported Browsers & Minimum Requirements

### Web Portal — Supported Browsers

| Browser | Minimum Version | Recommended |
|---------|----------------|-------------|
| Google Chrome | v110+ | ✅ Recommended |
| Mozilla Firefox | v108+ | ✅ Supported |
| Microsoft Edge | v110+ | ✅ Supported |
| Safari | v16+ | ✅ Supported |
| Opera | v95+ | ⚠️ Limited support |
| Internet Explorer | Any | ❌ Not supported |

### Mobile App Requirements

| Platform | Minimum OS | Recommended |
|----------|-----------|-------------|
| iOS (iPhone/iPad) | iOS 16.0+ | iOS 17+ |
| Android | Android 10+ | Android 13+ |

### Desktop App Requirements

| Platform | Minimum OS |
|----------|-----------|
| Windows | Windows 10 (64-bit) |
| macOS | macOS Monterey (12.0+) |

---

## 7. Common Technical Issues & Resolutions

---

### Issue 1: Cannot Log In — Forgot Password

**Steps:**
1. Go to `https://trade.perfecttradingco.com`
2. Click **"Forgot Password"** on the login screen
3. Enter the registered email address (`rajesh.mehta@gmail.com`)
4. Check email for a reset link (valid for 30 minutes)
5. Set a new password (min 12 characters, must include uppercase, number, and special character)
6. Log in with new credentials

**Note:** If email is not received within 5 minutes, check spam/junk folder. Contact support at 1-800-555-0177 if the issue persists.

---

### Issue 2: Two-Factor Authentication (2FA) Code Not Working

**Possible Causes & Fixes:**

| Cause | Fix |
|-------|-----|
| Device clock out of sync | Sync device time: Settings → General → Date & Time → Set Automatically |
| Wrong authenticator app account | Confirm the PerfectTrade entry is selected in Google Authenticator |
| App version bug (v4.3.0 on iOS 18.3) | Use Web Portal or Desktop App as workaround. Patch in v4.3.1 coming in 24–48 hrs |
| 2FA device lost | Call 1-800-555-0177 for identity verification and 2FA reset |

---

### Issue 3: App Crashing or Freezing

**For Mobile App:**
1. Force-close the app and reopen
2. Check for updates in App Store / Google Play
3. Clear app cache: Settings → PerfectTrade → Clear Cache (Android) or offload and reinstall (iOS)
4. Reinstall the app if issue persists
5. Ensure device OS meets minimum requirements

**For Web Portal:**
1. Clear browser cache and cookies (`Ctrl+Shift+Delete` / `Cmd+Shift+Delete`)
2. Disable browser extensions (especially ad blockers)
3. Try an incognito/private window
4. Switch to a supported browser (Chrome recommended)

---

### Issue 4: Charts or Portfolio Data Not Loading

**Steps:**
1. Hard-refresh the page: `Ctrl+Shift+R` (Windows) or `Cmd+Shift+R` (Mac)
2. Clear browser cache
3. Disable VPN or proxy if active (market data may be geo-restricted)
4. Check system status at `https://status.perfecttradingco.com`
5. If issue persists beyond 15 minutes, submit a support ticket

---

### Issue 5: Order Entry Form Not Submitting

**Steps:**
1. Verify sufficient cash or margin balance in the account
2. Check that the market is currently open (9:30 AM – 4:00 PM EST)
3. Clear browser cache or try a different browser
4. Disable browser extensions
5. Verify no open duplicate orders for the same symbol
6. Try the Desktop App or Mobile App as an alternative

---

### Issue 6: Unable to Connect API / Developer Access

**Steps:**
1. Verify API key is active: `https://api.perfecttradingco.com/dashboard`
2. Check rate limits — Standard tier: 100 requests/min; Gold tier: 500 requests/min
3. Confirm correct base URL: `https://api.perfecttradingco.com/v2/`
4. Check API status at `https://status.perfecttradingco.com`
5. Review API documentation: `https://api.perfecttradingco.com/docs`

---

### Issue 7: Account Locked After Failed Login Attempts

**Policy:** Account is temporarily locked after **5 consecutive failed login attempts**.

**Resolution:**
- Wait **15 minutes** for automatic unlock, then retry
- Or call **1-800-555-0177** for immediate unlock after identity verification
- To prevent recurrence, use the "Forgot Password" flow to reset credentials

---

## 8. FAQ — Technical Platform Questions

### Q: Why is my 2FA code being rejected on the iPhone app?
**A:** There is a known bug in **PerfectTrade iOS app v4.3.0** affecting 2FA on **iOS 18.3** devices. Engineering is working on a fix in v4.3.1, expected within **24–48 hours**. In the meantime, please use the **web portal** at `https://trade.perfecttradingco.com` or the **desktop app** — both work normally.

### Q: What is the current status of the PerfectTrade app?
**A:** The iOS app is currently experiencing a degraded state due to the v4.3.0 2FA issue. All other platforms — web portal, Android app, and desktop app — are **fully operational**. Check `https://status.perfecttradingco.com` for real-time updates.

### Q: My portfolio chart isn't loading on the web portal. What should I do?
**A:** Try a hard-refresh (`Cmd+Shift+R` or `Ctrl+Shift+R`), clear your browser cache, and disable any VPN. If the issue continues, check `https://status.perfecttradingco.com`. A similar issue was previously reported and resolved (see Ticket TKT-2025-03877 from April 22).

### Q: My order entry form froze while submitting. Was my order placed?
**A:** Check the **Order History** section in your account portal. If the order appears there, it was received. If not, the submission did not go through and you can safely resubmit. For immediate confirmation call the Trading Desk at **(212) 555-0120**.

### Q: What browsers does the web trading portal support?
**A:** The portal is best experienced on **Google Chrome v110+**. Firefox, Edge, and Safari are also supported. Internet Explorer is not supported.

### Q: How do I update the PerfectTrade mobile app?
**A:** Open the **App Store** (iOS) or **Google Play** (Android), search for "PerfectTrade," and tap **Update** if a newer version is available. Rajesh's iPhone currently shows **v4.3.0** — the upcoming patch **v4.3.1** will resolve the current 2FA issue.

### Q: How can I add or remove a trusted device?
**A:** Log into the web portal, go to **Settings → Security → Trusted Devices** to view, rename, or remove registered devices. Currently, Rajesh has 3 registered devices (MacBook Pro, iPhone 15, and Home Windows PC).

---

## 9. Technical Support Contact

| Channel | Details | Hours |
|---------|---------|-------|
| Phone | 1-800-555-0177 | Mon–Fri 7AM–10PM EST; Sat 9AM–6PM; Sun 10AM–4PM |
| Email | techsupport@perfecttradingco.com | Response within 4 business hours |
| Live Chat | Available on web portal (bottom-right widget) | Same as phone hours |
| Status Page | https://status.perfecttradingco.com | 24/7 |

---

## 10. Escalation Routing

| Condition | Route To |
|-----------|----------|
| Account balance / holdings questions | Account Balance Agent |
| Trade order questions | Trade Execution / Order Status Agent |
| Account locked + identity verification needed | Human Agent — Security Desk |
| Suspected unauthorized access | Human Agent — Security Desk (24/7 Hotline: 1-800-555-0199, option 9) |
| API billing or plan changes | Human Agent — Developer Support |
| Feature requests or product feedback | Human Agent — Customer Success |
