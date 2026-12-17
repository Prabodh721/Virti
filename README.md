<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# Run and deploy your AI Studio app

This contains everything you need to run your app locally.

View your app in AI Studio: https://ai.studio/apps/678d1ac6-83b0-4db1-8af0-3463b6f3b55b

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Configure environment variables in `.env.local` (or hosting Environment Variables / Secrets):
   - **Cashfree Payments (Server-Side)**:
     - `CASHFREE_APP_ID`, `CASHFREE_SECRET_KEY`, `CASHFREE_ENV`
   - **Gemini & Firebase**:
     - `GEMINI_API_KEY`, `VITE_FIREBASE_*` (see `.env.example`)
3. Run the app:
   `npm run dev`



## Razorpay Standard Checkout

Razorpay is added alongside the existing Cashfree integration for paid offerings.

1. Install dependencies with `npm install` (includes the `razorpay` server SDK).
2. Set these variables in your local `.env` file or Vercel Project Settings → Environment Variables:
   - `RAZORPAY_KEY_ID` — server-side key ID (also returned to checkout as the public key ID)
   - `RAZORPAY_KEY_SECRET` — server-only secret; never use a `VITE_` prefix
   - `RAZORPAY_ENV=TEST` for test mode, or `LIVE` after live activation
3. Restart/redeploy the backend after setting variables.
4. Open a paid product and choose the Razorpay checkout button. The server calculates the payable amount from the product and coupon, creates the Razorpay order, and persists a pending purchase.
5. Checkout sends the Razorpay order/payment/signature values to the server. The server validates the HMAC-SHA256 signature before granting access.

API routes:
- `POST /api/payments/razorpay/create-order`
- `POST /api/payments/razorpay/verify`
- `GET /api/payments/razorpay/status`

Do not commit `.env`. The `.gitignore` excludes environment files and local `.data` persistence. The existing Cashfree endpoints remain intact. Use Razorpay test keys and test payment methods before switching to live keys.
