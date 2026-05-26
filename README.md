# Visionary AI: AI Image Generation Platform

[![React](https://img.shields.io/badge/Frontend-React_19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Bundler-Vite-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Styling-Tailwind_CSS_v4-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Redux Toolkit](https://img.shields.io/badge/State-Redux_Toolkit-764ABC?logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Framer Motion](https://img.shields.io/badge/Animation-Framer_Motion-0055FF?logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Framework-Express.js-000000?logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Mongoose](https://img.shields.io/badge/ODM-Mongoose-880000?logo=mongoose&logoColor=white)](https://mongoosejs.com/)
[![OpenAI](https://img.shields.io/badge/AI-OpenAI-412991?logo=openai&logoColor=white)](https://openai.com/)
[![Stripe](https://img.shields.io/badge/Payments-Stripe-635BFF?logo=stripe&logoColor=white)](https://stripe.com/)
[![Cloudinary](https://img.shields.io/badge/Storage-Cloudinary-3448C5?logo=cloudinary&logoColor=white)](https://cloudinary.com/)
[![Nodemailer](https://img.shields.io/badge/Email-Nodemailer-22B573?logo=minutemailer&logoColor=white)](https://nodemailer.com/)
[![JWT](https://img.shields.io/badge/Auth-JWT-000000?logo=jsonwebtokens&logoColor=white)](https://jwt.io/)
[![Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?logo=vercel&logoColor=white)](https://vercel.com/)

Visionary AI is a production-grade, full-stack AI image generation platform that turns plain-text prompts into stunning artwork. The system combines a powerful text-to-image engine with advanced creative tools — prompt enhancement, image variations, inpainting, and AI upscaling — all wrapped in a polished dark-themed interface. Users buy credits via Stripe, generate images that are stored in Cloudinary, and can publish their creations to a vibrant community gallery. A dedicated admin panel offers full operational control over users, AI configuration, pricing rules, credit packages, content moderation, and platform settings.

---

# 🚀 Demo
 
Click the link below to see a demonstration of the Visionary AI platform.
 
Link 👉 https://drive.google.com/file/d/1d97CJw8mwHHLtYgFO1cio4oP6Hrurxye/view?usp=sharing 👈
 
---

## ✨ Features

| Category | Features |
|---|---|
| Public Discovery | Modern landing page with cinematic hero slider, showcase grid of eight AI art styles (portraits, landscapes, fantasy, sci-fi, anime, abstract, cinematic, architecture), feature-highlight sections with animated illustrations, and rotating user testimonials. |
| Authentication & Profiles | Secure JWT-based auth with HTTP-only cookies. Separate user and admin login flows. Forgot-password recovery via 6-digit OTP delivered by email. Profile management with Cloudinary-hosted profile photo uploads, password change, and account deletion. |
| Credit System | Credit-based usage with live balance chip in the navbar, signup-bonus crediting, atomic credit deduction on every generation, and full transaction ledger (signup-bonus, purchase, spend, admin-adjust, refund) with earned/spent summary. |
| Stripe Payment Gateway | Hosted Stripe Checkout integration with success/cancel redirects. Stripe webhook (raw-body verified) idempotently credits user accounts on successful payment; receipt emails are sent automatically. Three pre-defined credit packages (Starter, Creator, Professional). |
| Image Generation Dashboard | Central workspace with auto-resizing prompt input, aspect-ratio selector (square / portrait / landscape), 1–4 variation count picker, Magic Enhance toggle, live cost preview, animated generation progress, and 2×2 result grid with hover actions. |
| AI Image Generation Core | Secure backend calls to the OpenAI API (`gpt-image-2`) for text-to-image generation. Generated images are uploaded to Cloudinary, persisted in MongoDB, and added to the user's gallery instantly. |
| Magic Enhance | One-click prompt enhancer powered by `gpt-5.5` that rewrites short user prompts into rich, cinematic descriptions for dramatically better results. |
| Image Variations | Generate up to 4 stylistic variations of any existing gallery image or a freshly uploaded reference photo while preserving the subject. |
| Advanced Image Editing | Two-tab editor with **Inpainting** (HTML canvas brush mask + new prompt for the masked region) and **Upscaling** (2× or 4× AI-powered super-resolution with a Sharp fallback). |
| Personal Gallery | Filterable, searchable image library with sort options (newest / oldest), type filters (generation / variation / edit / upscale), aspect-ratio filters, pagination, title and tag editing, and one-click deletion. |
| Download & Share | One-click downloads in JPG or PNG (server-side Sharp conversion). Share menu with Twitter, Facebook, LinkedIn, Pinterest, WhatsApp, and copy-link options. |
| Community Gallery | Public feed where users can publish artworks with optional captions, browse newest or trending posts, like images with an animated heart, and view full post details with prompt copying. |
| Generation History | Detailed audit trail of every generation, edit, upscale, and variation — with type icon, status pill, credit cost, and one-click clear-all. |
| Admin Dashboard | Live KPIs (DAU, total users, new signups today, revenue today, revenue all-time, images today, credits sold, total generations) plus Recharts visualizations for revenue (area), generations (line), top users (bar), and DAU trend (area). |
| User Management | Full CRUD interface for all registered users — view details with aggregate stats, enable/disable accounts, manually adjust credit balances (with reason logging), and review per-user credit history and purchase history. |
| AI Configuration | Admin-controlled AI provider settings — API base URL, masked API key with show/hide, default image model, default text model, quality preset, and max dimensions. |
| Credit & Pricing Rules | Define platform economy: signup bonus, cost per image / edit / upscale / enhance, low-credit threshold. Full CRUD for credit packages with feature lists, best-value highlighting, and display order. |
| Content Moderation | Platform-wide image moderation grid with thumbnail browsing, type filters, public/private filters, prompt search, full image inspection modal, delete-image action, and disable-user-for-violation action. |
| System Settings | Manage global platform behavior — site name, tagline, logo and favicon upload to Cloudinary, SEO meta tags (title, description, keywords), allow-registration toggle, and maintenance-mode toggle. |
| Email Notifications | Dark-themed branded transactional emails for OTP delivery, welcome messages, purchase receipts, and low-credit warnings — all powered by Nodemailer SMTP. |
| Notifications | Real-time success and error feedback powered by React Toastify across the entire app. |

---

## 🛠️ Technologies Used

### Frontend (Client)
* **React 19:** Frontend library for building dynamic user interfaces.
* **Vite:** Lightning-fast dev server and bundler.
* **Tailwind CSS v4:** CSS-first utility framework with custom `@theme` design tokens for the violet/cyan/magenta dark palette.
* **Framer Motion:** Production-grade animation library powering hero parallax, page transitions, scroll reveals, modal entrances, and micro-interactions.
* **Redux Toolkit & React-Redux:** Predictable state management for auth, credits, generation workspace, gallery, community, and packages.
* **React Router v7:** Client-side routing with route guards for protected and admin-only pages.
* **Axios:** HTTP client with interceptors for cookie-based auth and friendly error messaging.
* **Recharts:** Interactive charts on the admin dashboard (revenue area, generations line, top-users bar, DAU trend).
* **React Hook Form + Yup:** Form state management with schema validation across all auth and admin forms.
* **Stripe.js:** Browser-side Stripe primitives.
* **React Icons & React Toastify:** Icon library and toast notifications.
* **date-fns:** Date formatting and relative-time helpers.

### Backend (Server) & Database
* **Node.js & Express.js:** Scalable backend runtime and web framework (ES modules).
* **MongoDB & Mongoose:** Document database with rich modeling, populated queries, compound indexes, and TTL indexes for forgot-password OTPs.
* **Bcrypt:** Secure password hashing.
* **JSON Web Token (JWT):** HTTP-only cookie-based authentication with admin role guards.
* **Multer:** Middleware for handling multipart/form-data file uploads (memory storage).
* **Sharp:** High-performance image processing for JPG/PNG conversion and resampling-based upscale fallback.
* **Helmet, CORS, Morgan, Cookie-parser:** Security and middleware essentials.

### Third-Party Services
* **OpenAI:** Image generation (`gpt-image-2`) for text-to-image, variations, and inpainting, plus prompt enhancement (`gpt-5.5`).
* **Stripe:** Hosted Checkout for payments with webhook-verified credit top-ups and idempotent event handling.
* **Cloudinary:** Cloud storage for user profile photos, generated images, edits, upscales, and branding assets (logo, favicon).
* **Nodemailer (SMTP):** Transactional emails for OTP delivery, welcome messages, purchase receipts, and low-credit warnings, all wrapped in a branded dark-theme HTML template.

---

## ⚙️ Installation & Setup

Clone the repository and navigate to the project folder to install dependencies.
```bash
  git clone https://github.com/MrTharinduDasantha/Visionary-AI.git
  cd Visionary-AI
```

**1. MongoDB Setup**

Before running the backend, set up your database:
* Sign in to [MongoDB Atlas](https://www.mongodb.com/).
* Create a new cluster and database named `visionary_ai_db`.
* Whitelist your IP address and create a database user.
* Copy the connection string — you will use it for the `MONGODB_URI` environment variable in the next step.

> ℹ️ The application auto-creates an initial admin account on first server startup using the credentials defined in the server `.env` file (`ADMIN_EMAIL` / `ADMIN_PASSWORD`). All required collections, indexes, and singleton configuration documents (AI config, pricing rules, platform settings) are created automatically by Mongoose on first connection.

**2. Cloudinary Setup**

* Sign up at [Cloudinary](https://cloudinary.com/) and grab your account's `CLOUDINARY_URL` from the dashboard.
* This single URL is used by the server for profile photos, generated images, edits, upscales, and platform branding assets (logo and favicon).

**3. OpenAI API Key Setup**

Visionary AI uses OpenAI for both image generation (`gpt-image-2`) and prompt enhancement (`gpt-5.5`). To obtain an API key:

1. Sign up or log in at [OpenAI Platform](https://platform.openai.com/).
2. Navigate to **Dashboard → API keys** ([https://platform.openai.com/api-keys](https://platform.openai.com/api-keys)).
3. Click **Create new secret key**, give it a descriptive name (e.g. *"Visionary AI Production"*), and click **Create secret key**.
4. **Copy the key immediately** — OpenAI will only show it once. Store it safely; you will use it as your `OPENAI_API_KEY`.
5. Open [Settings → Billing](https://platform.openai.com/account/billing/overview) and add a payment method. OpenAI's image and chat models are paid services — you must have an active billing setup to generate images.
6. (Optional) Set a monthly **usage limit** under [Settings → Limits](https://platform.openai.com/account/limits) to protect against unexpected charges during development.

> 🔐 **Treat your API key like a password.** Never commit it to GitHub, never paste it into client-side code, and never share it publicly. Visionary AI keeps it on the server only and exposes a masked version inside the admin panel.

> 💡 The default models are configured via `OPENAI_IMAGE_MODEL` and `OPENAI_TEXT_MODEL` in the server `.env`. If your API access doesn't include `gpt-image-2` or `gpt-5.5`, swap them for any available OpenAI image and chat models without touching the code.

**4. Server Deployment to Vercel & Stripe Webhook Setup**

Visionary AI's Stripe webhook requires a publicly reachable HTTPS endpoint. The simplest way to obtain one during development is to deploy the server to Vercel for free.

1. Push the project to your GitHub account.
2. Sign in to [Vercel](https://vercel.com/) and import the repository.
3. Set the **Root Directory** to `server` and add environment variables relevant to the server (change NODE_ENV in those environment variables to production), and deploy. You will receive a live URL like `https://your-project.vercel.app`.
4. Open the [Stripe Dashboard → Developers → Webhooks](https://dashboard.stripe.com/test/webhooks) and click **Add destination**.
5. Select the following three events:
   * `checkout.session.completed`
   * `checkout.session.expired`
   * `payment_intent.payment_failed`
6. Select destination type as **Webhook endpoint**.
7. Add the **Endpoint URL** `https://your-project.vercel.app/api/webhook/stripe` and **Create destination**.
8. Then copy the **Signing secret** — this is your `STRIPE_WEBHOOK_SECRET`.
9. From [Stripe Dashboard → Developers → API keys](https://dashboard.stripe.com/test/apikeys), copy your **Secret key** (`STRIPE_SECRET_KEY`) and **Publishable key** (`STRIPE_PUBLISHABLE_KEY`).

> ⚠️ Both keys must come from the **same Stripe environment** (test or live). Mixing them will cause webhook verification to fail.

**5. Server Setup (Backend)**

Navigate to the server directory and install dependencies:
```bash
cd server
npm install
```

**Environment Variables (Server)**

Create a `.env` file in the `server` folder and add the following configuration:
```bash
# ----- Server -----
PORT = 5000
NODE_ENV = development
CLIENT_URL = http://localhost:5173

# ----- MongoDB -----
MONGODB_URI = "Enter your MongoDB connection string"

# ----- JWT / Auth -----
JWT_SECRET = visionary_ai_website_secret_key
JWT_EXPIRES_IN = 7d
COOKIE_NAME = visionary_token

# ----- Admin (auto-seeded on first server startup) -----
ADMIN_EMAIL = admin@gmail.com
ADMIN_PASSWORD = Admin123
ADMIN_NAME = Visionary Admin

# ----- Cloudinary -----
CLOUDINARY_URL = "Enter your Cloudinary URL"

# ----- OpenAI -----
OPENAI_API_KEY = "Enter your OpenAI API key"
OPENAI_BASE_URL = https://api.openai.com/v1
OPENAI_IMAGE_MODEL = gpt-image-2
OPENAI_TEXT_MODEL = gpt-5.5

# ----- Stripe -----
STRIPE_SECRET_KEY = "Enter your Stripe secret key"
STRIPE_PUBLISHABLE_KEY = "Enter your Stripe publishable key"
STRIPE_WEBHOOK_SECRET = "Enter your Stripe webhook signing secret"

# ----- Email (SMTP via Nodemailer) -----
SMTP_HOST = smtp.gmail.com
SMTP_PORT = 465
SMTP_SECURE = true
SMTP_USER = "Enter your SMTP email"
SMTP_PASS = "Enter your SMTP app password"
EMAIL_FROM_NAME = Visionary AI
EMAIL_FROM_ADDRESS = no-reply@visionary-ai.com
```

> 📧 For Gmail SMTP, generate an [App Password](https://myaccount.google.com/apppasswords).

**6. Client Setup (Frontend)**

Open a new terminal window, navigate to the client directory, and install dependencies:
```bash
cd client
npm install
```

**Environment Variables (Client)**

Create a `.env` file in the `client` folder and add the following configuration:
```bash
# Base URL of the backend API
VITE_API_URL = "https://your-project.vercel.app/api"

# Stripe publishable key (must match STRIPE_PUBLISHABLE_KEY in server/.env)
VITE_STRIPE_PUBLISHABLE_KEY = "Enter your Stripe publishable key"
```

> 💡 Use the live Vercel server URL for `VITE_API_URL` so Stripe webhooks can reach a publicly accessible endpoint. For local-only development without Stripe, you can use `http://localhost:5000/api`.

**7. Run the Application**

Start the backend server:
```bash
cd server
npm run dev
```

Start the frontend development server:
```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## 💻 Usage

**Admin Workflow:**

1. Visit `/admin/login` and sign in with the credentials from your server `.env` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`). The admin account is auto-provisioned on first server startup.

2. Open the **Dashboard** to view live KPIs (DAU, revenue, images today, credits sold) and 7-day Recharts visualizations.

3. Visit **AI Configuration** and verify the API base URL, paste your OpenAI API key, and confirm the default image and text models. Set max dimensions and default quality.

4. Visit **Pricing Rules** and configure signup bonus, cost per image, cost per edit, cost per upscale, cost per enhance, and the low-credit threshold.

5. Visit **Credit Packages** and create the three default tiers — **Starter**, **Creator** (mark as Best Value), and **Professional**.

6. Use **Users** to browse all registered users, view individual stats, enable/disable accounts, and manually adjust credit balances when needed.

7. Use **Moderation** to inspect every image generated on the platform, delete inappropriate content, and disable users who violate policies.

8. Use **Payments** to review platform-wide revenue and recent transactions.

9. Use **Settings** to manage site branding (logo, favicon, name, tagline), SEO meta tags, and toggle registration or maintenance mode.

**User Workflow:**

1. **Register** an account with name, email, password, and an optional profile photo. You'll receive signup-bonus credits instantly and a welcome email.

2. From the home page, explore the showcase grid, feature highlights, and pricing tiers, or jump straight into the workspace.

3. Visit **Generate** to access the main workspace. Type a prompt, choose an aspect ratio (square / portrait / landscape), select the number of variations (1–4), and optionally enable Magic Enhance.

4. Click **Generate** — the AI returns your images in seconds. They appear in a result grid with hover actions for view, edit, download, and share.

5. Visit your **Gallery** to browse all images you've ever generated, filter by type, search by prompt, edit titles and tags, or delete creations.

6. Click any image to open the **Image Detail** view — download in JPG/PNG, share to social media, publish to the community, or open the **Editor** for inpainting or upscaling.

7. In the **Editor**, paint a mask on any region and describe what should replace it (Inpainting), or upscale the image 2× or 4× for higher detail (Upscaling).

8. Visit **Community** to browse public artworks, like posts you love, and view prompts that inspire you.

9. Visit **Credits** to see your balance, transaction history, and earn/spend summary. Click **Top up** to head to **Pricing**.

10. On the **Pricing** page, pick a credit pack and complete the secure **Stripe Checkout**. On success, credits are added instantly and a receipt is emailed to you.

---

## 📸 Screenshots

### User Authentication (Register, Login)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%201.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%202.png)

### Public Pages (Home, Showcase, Community, Pricing, About, Contact)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%203.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%204.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%205.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%206.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%207.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%208.png)

### Generation Workspace
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%209.png)

### Gallery & Image Detail
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2010.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2011.png)

### Image Editor (Inpainting & Upscaling)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2012.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2013.png)

### Credits
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2014.png)

### Generation History
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2015.png)

### User Profile & Change Password
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2016.png)

### Forgot Password Flow (Email → OTP → Reset)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2017.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2018.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2019.png)

### Admin Login & Dashboard
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2020.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2021.png)

### Admin — User Management
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2022.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2023.png)

### Admin — AI Configuration & Pricing Rules
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2024.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2025.png)

### Admin — Credit Packages
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2026.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2027.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2028.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2029.png)

### Admin — Payments
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2030.png)

### Admin — Content Moderation
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2031.png)
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2032.png)

### Admin — System Settings
![image alt](https://github.com/MrTharinduDasantha/Visionary-AI/blob/2f87eb5c85e06074e05cb438c01bd91fccbb806a/client/src/assets/website/Img%20-%2033.png)

<h4 align="center"> Don't forget to leave a star ⭐️ </h4>
