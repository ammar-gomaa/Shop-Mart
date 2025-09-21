import Link from "next/link";
import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 py-16 px-8 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-0.5 mb-4">
              <div className="bg-black text-white w-8 h-8 flex items-center justify-center font-bold">
                S
              </div>
              <span className="text-xl font-bold text-gray-900 dark:text-gray-100">
                hopMart
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-400 text-sm mb-6">
              Your one-stop destination for the latest technology, fashion, and
              lifestyle products. Quality guaranteed with fast shipping and
              excellent customer service.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <div className="flex items-start gap-2">
                <svg
                  className="w-4 h-4 mt-1 text-gray-500 dark:text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  123 Shop Street, October City,
                  <br />
                  DC 12345
                </span>
              </div>

              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                </svg>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  (+20) 01093333333
                </span>
              </div>

              <div className="flex items-center gap-2">
                <svg
                  className="w-4 h-4 text-gray-500 dark:text-gray-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                  <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                </svg>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  support@shopmart.com
                </span>
              </div>
            </div>
          </div>

          {/* Shop Section */}
          <div>
            <h3 className="font-semibold text-black dark:text-gray-100 mb-4">
              SHOP
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/electronics"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/fashion"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Fashion
                </Link>
              </li>
              <li>
                <Link
                  href="/home-garden"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Home & Garden
                </Link>
              </li>
              <li>
                <Link
                  href="/sports"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Sports
                </Link>
              </li>
              <li>
                <Link
                  href="/deals"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Deals
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service Section */}
          <div>
            <h3 className="font-semibold text-black dark:text-gray-100 mb-4">
              CUSTOMER SERVICE
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/contact"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  href="/help"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Help Center
                </Link>
              </li>
              <li>
                <Link
                  href="/track-order"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Track Your Order
                </Link>
              </li>
              <li>
                <Link
                  href="/returns"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Returns & Exchanges
                </Link>
              </li>
              <li>
                <Link
                  href="/size-guide"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Size Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* About Section */}
          <div>
            <h3 className="font-semibold text-black dark:text-gray-100 mb-4">
              ABOUT
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  About shopmart
                </Link>
              </li>
              <li>
                <Link
                  href="/careers"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Careers
                </Link>
              </li>
              <li>
                <Link
                  href="/press"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Press
                </Link>
              </li>
              <li>
                <Link
                  href="/investor-relations"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Investor Relations
                </Link>
              </li>
              <li>
                <Link
                  href="/sustainability"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Sustainability
                </Link>
              </li>
            </ul>
          </div>

          {/* Policies Section */}
          <div>
            <h3 className="font-semibold text-black dark:text-gray-100 mb-4">
              POLICIES
            </h3>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/privacy"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/shipping"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/refund"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-gray-100"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
