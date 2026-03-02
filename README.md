# ShopSphere – Myntra Inspired Ecommerce Front‑End

A simple, modern ecommerce website for online shopping, inspired by platforms like Myntra. Built as a **static HTML + CSS + JavaScript** project so you can run it from any IDE and deploy easily.

## Features

- **Real-time product images**: Uses live image URLs from Unsplash/Pexels (you can swap to Cloudinary easily).
- **Product listing**: Collection grid with categories like Men, Women, Footwear, Accessories.
- **Filters**: Clickable category pills to filter products.
- **Cart option (Add to Cart)**:
  - Add items to cart from any section.
  - Increase/decrease quantity or remove items.
  - Automatic totals and item count.
- **Checkout + Payment (Demo)**:
  - Shipping details form.
  - Card input fields.
  - Simulated payment flow (no real money).
  - Order summary with subtotal, shipping, total.

> In a real project, you would plug in Stripe / Razorpay / PayPal etc. where the demo alert is in `app.js`.

---

## How to Run Locally (Any IDE)

1. **Open the folder**
   - Open `c:\Users\affan\affan` in Cursor, VS Code, or any IDE.

2. **Run with a simple static server (recommended)**
   - Using VS Code: install the **Live Server** extension → right click `index.html` → **Open with Live Server**.
   - Or using Node.js:

     ```bash
     npm install -g serve
     serve .
     ```

   - Then open the shown URL in your browser (e.g. `http://localhost:3000`).

3. **Or open directly**
   - Double‑click `index.html` to open in a browser (some features like smooth scrolling still work fine).

---

## How to Push Project to GitHub (from Any IDE)

1. **Install Git** (if not already)
   - Download from `https://git-scm.com/` and install.

2. **Create a GitHub account**
   - Go to `https://github.com` and sign up / sign in.

3. **Initialize the repo in this folder**

   Open a terminal in `c:\Users\affan\affan` and run:

   ```bash
   git init
   git add .
   git commit -m "Initial commit - ShopSphere ecommerce front-end"
   ```

4. **Create a new empty repository on GitHub**
   - On GitHub, click **New repo**.
   - Give it a name like `shopsphere-ecommerce`.

5. **Connect local project to GitHub**

   In the same terminal, follow the instructions GitHub gives you, usually:

   ```bash
   git branch -M main
   git remote add origin https://github.com/<your-username>/shopsphere-ecommerce.git
   git push -u origin main
   ```

6. Your project is now **available on GitHub**.

---

## How to Deploy on Vercel

1. Go to `https://vercel.com/` and log in.
2. Connect your **GitHub** account.
3. Click **Add New → Project**.
4. Select your `shopsphere-ecommerce` repository.
5. Framework preset:
   - Since this is a static site, you can choose **Other** or **Static HTML** (Vercel will detect `index.html`).
6. Click **Deploy**.
7. Vercel will give you a **live URL** like:
   - `https://shopsphere-ecommerce-yourname.vercel.app`

---

## How to Use Your Own Product Images (Cloudinary)

1. Go to `https://cloudinary.com/`.
2. Create a **free account**.
3. Upload your product images.
4. Copy the public image URL from Cloudinary.
5. Open `products.js` and replace the `image` field for any product, for example:

   ```js
   image: "https://res.cloudinary.com/<your-cloud-name>/image/upload/v123456789/your-image.jpg";
   ```

6. Save the file and refresh the browser – your new product image appears instantly.

---

## Where Is the “Payment Option” in Code?

- The **checkout form and payment button** live inside:
  - `index.html` → the **Checkout & Payment** section.
- The **demo payment logic** (alert + cart clear) is in:
  - `app.js` → `handleCheckoutSubmit` function.

To integrate a real gateway (Stripe/Razorpay/etc.), replace the demo alert with the provider’s JavaScript SDK calls and server API.

