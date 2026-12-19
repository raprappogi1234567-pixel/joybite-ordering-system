# JoyBite Ordering System

A separate responsive food-ordering practice project. This is an unofficial prototype and is not affiliated with any existing restaurant brand.

## Pages
- `index.html` — customer flow: Delivery / Dine In / Take Out, menu categories, basket and order submission.
- `staff.html` — Cashier, Kitchen and Rider dashboard views.
- `apps-script/Code.gs` — starter Google Sheets API.

## Customer flow
- Delivery asks for name, mobile number, complete address and payment method before showing the menu.
- Dine In and Take Out go directly to the menu.
- Categories: Burgers, Chicken Meals, Rice Meals, Pasta, Sides, Drinks and Desserts.
- Delivery charge is intentionally left configurable for the restaurant to confirm.

## Demo mode
Without an Apps Script URL, orders are stored in the current browser's local storage. This is only a local demo; it does not sync between devices. GCash is a demo label only. No real payments or payment credentials are collected.

## Google Sheets connection
1. Create a Google Sheet.
2. Open **Extensions → Apps Script**.
3. Copy `apps-script/Code.gs` into the script editor.
4. Replace `PASTE_YOUR_GOOGLE_SHEET_ID_HERE` with the ID from the spreadsheet URL.
5. Run `setupSheet()` once and authorize it.
6. Deploy → New deployment → Web app. For a temporary prototype, execute as your account and choose an access setting appropriate for your test. Public access makes the endpoint accessible to anyone who has the URL; do not use sensitive customer/payment data.
7. Copy the Web App URL. Paste it into `API_URL` in `index.html` and into the API URL field in `staff.html`.

The customer page sends `createOrder` requests. Staff pages poll `listOrders` approximately every 7 seconds and send `updateStatus` requests. All staff devices must use the same deployed URL.

## Order workflow
- Cashier: Pending → Accepted or Rejected.
- Kitchen: Accepted → Preparing → Ready (or Ready for Pickup).
- Rider: Assigned to Rider → Picked Up → Out for Delivery → Delivered.

## Before production
This starter is not a secure POS system. Add staff authentication/authorization, server-side validation, abuse protection, audit logging, reliable order IDs, privacy controls, and a proper payment provider integration. Do not collect card details or GCash PIN/OTP in this site. Configure the delivery fee and rider assignment policy before launch.
