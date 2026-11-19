# 🛒 ShopMart

A full e-commerce storefront built with **Next.js 15 App Router**, **TypeScript** and **Tailwind CSS v4**. It covers the complete shopping flow: browsing and filtering products, cart, wishlist, authentication, checkout with online payment or cash on delivery, and order history.

**[🔗 Live Demo](https://shop-mart-tawny.vercel.app)**

![Next.js](https://img.shields.io/badge/Next.js_15-000000?style=flat&logo=nextdotjs&logoColor=white)
![React](https://img.shields.io/badge/React_19-20232A?style=flat&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_v4-06B6D4?style=flat&logo=tailwindcss&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-000000?style=flat&logo=shadcnui&logoColor=white)

---

## ✨ Features

- **Product catalog**: product listing, product details pages, and filtering by **category** and **brand** through URL search params.
- **Featured carousels**: autoplaying product sliders built on Embla Carousel.
- **Authentication**: sign up and sign in, with the session kept in a typed `AuthContext`.
- **Cart**: add items, update quantities, remove items and clear the cart, all synced with the API, with the cart count shared through `CartContext`.
- **Wishlist**: save products for later.
- **Checkout**: **online payment** (redirects to a hosted checkout session) or **cash on delivery**.
- **Orders & profile**: an order history page (`/allorders`) and a profile page where users can update their account details.
- **Dark / light theme**: a theme toggle with persisted preference.
- **UX details**: route-level `loading.tsx`, a custom `not-found` page, and toast notifications.

## 🧱 Tech Stack

| Area | Tools |
|------|-------|
| Framework | Next.js 15 (App Router, Turbopack), React 19 |
| Language | TypeScript (typed interfaces for products, cart and categories) |
| Styling | Tailwind CSS v4, `tw-animate-css` |
| UI components | shadcn/ui on Radix primitives (Dialog, Dropdown, Tabs, Navigation Menu) |
| State | React Context (Auth, Cart, Wishlist, Theme) |
| Other | Embla Carousel, Lucide icons, react-hot-toast |

## 📂 Project Structure

```
src/
├── app/
│   ├── (pages)/            # Route group: products, categories, brands, cart,
│   │                       # wishlist, allorders, profile, login
│   ├── register/
│   ├── layout.tsx          # Root layout + providers
│   ├── loading.tsx
│   └── not-found.tsx
├── components/
│   ├── Context/            # AuthContext, CartContext, WishlistContext, ThemeContext
│   ├── ui/                 # shadcn/ui components
│   ├── Checkout/  Navbar/  Footer/  ProductCarousel/  ProductSlider/ ...
├── interfaces/             # TypeScript models (product, cart, category)
├── Helpers/                # formatPrice, etc.
└── lib/                    # utils (cn helper)
```

## 🚀 Getting Started

```bash
git clone https://github.com/ammar-gomaa/Shop-Mart.git
cd Shop-Mart
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## 🔌 API

The app uses the [Route Academy E-commerce API](https://ecommerce.routemisr.com) for products, categories, brands, auth, cart, wishlist and orders.

## 📌 What I Learned

- Structuring a real-world App Router project with route groups and server components that read `searchParams` for filtering.
- Keeping cart and wishlist state consistent between the UI and a remote API.
- Building an accessible, themeable component system on shadcn/ui and Radix.

---

Built by **[Ammar Gomaa](https://github.com/ammar-gomaa)**
