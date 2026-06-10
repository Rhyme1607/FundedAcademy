"use client";

import Navbar from "../components/shared/Navbar";

import Footer from "../components/shared/Footer";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function CheckoutPage() {
  const [formData, setFormData] = useState({
    email: "",
    firstName: "",
    lastName: "",
    country: "",
    address: "",
    apartment: "",
    city: "",
    postalCode: "",
    companyName: "",
    phone: "",
    agreeToTerms: false,
    paymentMethod: "card",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target;
    setFormData((prev) => ({ ...prev, [name]: checked }));
  };

  const handlePaymentChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, paymentMethod: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-[#cfe400] selection:text-black">
      <Navbar />

      <main className="max-w-[1240px] mx-auto px-6 md:px-10 pt-[68px] pb-12 lg:pt-[92px] lg:pb-20">
        {/* Header Content */}
        <div className="text-center mb-12 lg:mb-16">
          <h1 className="text-[32px] md:text-[48px] font-bold font-display mb-4 leading-tight">
            Start Your <br className="md:hidden" />
            Funded Academy Journey
          </h1>
          <p className="text-[#A1A1A1] text-[16px] md:text-[18px]">
            Almost there, please fill-up all the information and get funded.
          </p>
        </div>

        <div className="lg:max-w-[1000px] lg:mx-auto">
          {/* Top Cards Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {/* Product Details Card */}
          <div className="bg-[#111111] p-8 rounded-[12px] border border-[#222222]">
            <h3 className="text-[20px] font-bold font-display mb-6">
              Product Details
            </h3>

            <div className="space-y-6">
              <div>
                <p className="text-[#A1A1A1] text-[14px] mb-2">Challenge</p>
                <div className="inline-block bg-[#cfe400] text-black px-4 py-2 rounded-[6px] text-[14px] font-bold">
                  2-Step Challenge
                </div>
              </div>
              <div>
                <p className="text-[#A1A1A1] text-[14px] mb-2">Account</p>
                <div className="inline-block bg-[#cfe400] text-black px-4 py-2 rounded-[6px] text-[14px] font-bold">
                  $5000
                </div>
              </div>
            </div>
          </div>

          {/* Price & Payment Card */}
          <div className="bg-[#111111] p-8 rounded-[12px] border border-[#222222] flex flex-col justify-between relative overflow-hidden">
            <div className="text-right mb-8">
              <div className="flex items-center justify-end gap-3 mb-1">
                <span className="text-[48px] font-bold font-display leading-none">
                  $35
                </span>
                <span className="text-[20px] text-[#555555] line-through font-medium decoration-1">
                  $68
                </span>
              </div>
            </div>

            <div className="mt-auto">
              <p className="text-[#A1A1A1] text-[12px] text-right mb-3">
                We Accept
              </p>
              <div className="flex justify-end opacity-90">
                <Image
                  src="/Checkout/Group 665.svg"
                  alt="Payment Methods"
                  width={240}
                  height={40}
                  className="h-8 w-auto"
                />
              </div>
            </div>
          </div>
        </div>

          {/* Billing Details Form */}
          <div className="space-y-8">
          <div>
            <h2 className="text-[24px] font-bold font-display mb-8">
              Billing Details
            </h2>

            <div className="space-y-4">
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="w-full px-5 py-4 bg-[#111111] border border-[#222222] rounded-[8px] focus:outline-none focus:border-[#cfe400] transition-colors placeholder:text-[#555555] text-white"
                value={formData.email}
                onChange={handleChange}
              />

              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  className="flex-1 px-5 py-4 bg-[#111111] border border-[#222222] rounded-[8px] focus:outline-none focus:border-[#cfe400] transition-colors placeholder:text-[#555555] text-white"
                  value={formData.firstName}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  className="flex-1 px-5 py-4 bg-[#111111] border border-[#222222] rounded-[8px] focus:outline-none focus:border-[#cfe400] transition-colors placeholder:text-[#555555] text-white"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>

              <input
                type="text"
                name="country"
                placeholder="Country/Region"
                className="w-full px-5 py-4 bg-[#111111] border border-[#222222] rounded-[8px] focus:outline-none focus:border-[#cfe400] transition-colors placeholder:text-[#555555] text-white"
                value={formData.country}
                onChange={handleChange}
              />

              <input
                type="text"
                name="apartment"
                placeholder="Apartment/Suite/Unit/Etc. (optional)"
                className="w-full px-5 py-4 bg-[#111111] border border-[#222222] rounded-[8px] focus:outline-none focus:border-[#cfe400] transition-colors placeholder:text-[#555555] text-white"
                value={formData.apartment}
                onChange={handleChange}
              />

              <div className="flex flex-col md:flex-row gap-4">
                <input
                  type="text"
                  name="city"
                  placeholder="Town/City"
                  className="flex-1 px-5 py-4 bg-[#111111] border border-[#222222] rounded-[8px] focus:outline-none focus:border-[#cfe400] transition-colors placeholder:text-[#555555] text-white"
                  value={formData.city}
                  onChange={handleChange}
                />
                <input
                  type="text"
                  name="postalCode"
                  placeholder="Postal Code"
                  className="flex-1 px-5 py-4 bg-[#111111] border border-[#222222] rounded-[8px] focus:outline-none focus:border-[#cfe400] transition-colors placeholder:text-[#555555] text-white"
                  value={formData.postalCode}
                  onChange={handleChange}
                />
              </div>

              <input
                type="text"
                name="companyName"
                placeholder="Company Name (optional)"
                className="w-full px-5 py-4 bg-[#111111] border border-[#222222] rounded-[8px] focus:outline-none focus:border-[#cfe400] transition-colors placeholder:text-[#555555] text-white"
                value={formData.companyName}
                onChange={handleChange}
              />

              <input
                type="tel"
                name="phone"
                placeholder="Phone Number*"
                className="w-full px-5 py-4 bg-[#111111] border border-[#222222] rounded-[8px] focus:outline-none focus:border-[#cfe400] transition-colors placeholder:text-[#555555] text-white"
                value={formData.phone}
                onChange={handleChange}
              />

              <div className="flex items-start gap-3 mt-4">
                <div className="relative flex items-center mt-1">
                  <input
                    type="checkbox"
                    name="phoneConsent" // Corrected name for phone consent checkbox
                    className="peer sr-only"
                  />
                  <div className="w-[18px] h-[18px] border border-[#555555] rounded-[2px] transition-colors peer-checked:bg-white peer-checked:border-white"></div>
                  <svg
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-black pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10 3L4.5 8.5L2 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <p className="text-[12px] text-[#777777] leading-relaxed">
                  By checking this box and entering your phone number above, you
                  consent to receive marketing text messages (such as [promotion
                  codes] and [cart reminders]) from [company name] at the number
                  provided, including messages sent by autodialer. Consent is
                  not a condition of any purchase. Message and data rates may
                  apply. Message frequency varies. You can unsubscribe at any
                  time by replying STOP or clicking the unsubscribe link (where
                  available) in one of our messages. View our Privacy Policy and
                  Terms of Service.
                </p>
              </div>
            </div>
          </div>

          {/* Payment Method Card (Order Breakdown) */}
          <div className="bg-[#111111] p-8 rounded-[12px] border border-[#222222]">
            <h3 className="text-[20px] font-bold font-display mb-6">
              Payment Method
            </h3>

            {/* Coupon Input */}
            <div className="relative mb-8">
              <input
                type="text"
                placeholder="Enter Coupon Code"
                className="w-full pl-5 pr-[100px] py-4 bg-[#1E1E1E] border border-transparent rounded-[8px] focus:outline-none focus:border-[#cfe400] text-white placeholder:text-[#555555] text-[14px]"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-[#cfe400] hover:bg-[#d9ef00] text-black text-[12px] font-bold px-6 rounded-[6px] transition-colors uppercase">
                Apply
              </button>
            </div>

            {/* Order Breakdown */}
            <div className="space-y-4 text-[14px]">
              <div className="flex justify-between font-medium">
                <span className="text-white">Product</span>
                <span className="text-white">Price</span>
              </div>
              <div className="text-[#A1A1A1]">2 Step Challenge - $5000</div>

              <div className="h-[1px] bg-[#222222] my-4"></div>

              <div className="flex justify-between items-center">
                <span className="text-white">Subtotal</span>
                <span className="text-white font-medium">$798</span>
              </div>
              <div className="flex justify-between items-center text-[#cfe400]">
                <span>Coupon: Xmas25 (applied)</span>
                <span>-$398</span>
              </div>

              <div className="h-[1px] bg-[#222222] my-4"></div>

              <div className="flex justify-between items-center">
                <span className="text-white font-bold">Total</span>
                <span className="text-[20px] font-bold text-white">
                  $400.00 USD
                </span>
              </div>
            </div>
          </div>

          {/* Your Order Summary Card (Payment Selection) */}
          <div className="bg-[#111111] p-8 rounded-[12px] border border-[#222222]">
            <h3 className="text-[20px] font-bold font-display mb-6">
              Your Order Summary
            </h3>

            {/* Payment Options */}
            <div className="space-y-4 mb-8">
              {/* Credit/Debit Card */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5 rounded-full border border-[#555555] group-hover:border-[#cfe400] transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="card"
                    checked={formData.paymentMethod === "card"}
                    onChange={handlePaymentChange}
                    className="peer sr-only"
                  />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#cfe400] opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                </div>
                <span className="text-[14px] font-medium">
                  Credit/Debit Card
                </span>
              </label>

              {/* PayPal */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5 rounded-full border border-[#555555] group-hover:border-[#cfe400] transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="paypal"
                    checked={formData.paymentMethod === "paypal"}
                    onChange={handlePaymentChange}
                    className="peer sr-only"
                  />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#cfe400] opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                </div>
                <span className="text-[14px] font-medium">PayPal</span>
              </label>

              {/* Crypto */}
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center w-5 h-5 rounded-full border border-[#555555] group-hover:border-[#cfe400] transition-colors">
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="crypto"
                    checked={formData.paymentMethod === "crypto"}
                    onChange={handlePaymentChange}
                    className="peer sr-only"
                  />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#cfe400] opacity-0 peer-checked:opacity-100 transition-opacity"></div>
                </div>
                <span className="text-[14px] font-medium">Crypto</span>
              </label>
            </div>

            <p className="text-[12px] text-[#555555] leading-relaxed mb-6">
              Your personal data will be used to process your order, support
              your experience throughout this website, and for other purposes
              described in our privacy policy.
            </p>

            {/* Terms Checkbox */}
            <div className="flex items-center gap-3 mb-8">
              <label className="flex items-center gap-3 cursor-pointer select-none group">
                <div className="relative">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleCheckboxChange}
                    className="peer sr-only"
                  />
                  <div className="w-[18px] h-[18px] border border-white rounded-[2px] transition-colors peer-checked:bg-white peer-checked:border-white"></div>
                  <svg
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-black pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M10 3L4.5 8.5L2 6"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <span className="text-[14px] text-white">
                  I have read and agree to the website{" "}
                  <Link
                    href="/terms"
                    className="text-[#cfe400] underline decoration-[#cfe400] underline-offset-2"
                  >
                    terms and conditions
                  </Link>{" "}
                  *
                </span>
              </label>
            </div>

            {/* Place Order Button */}
            <button className="w-full bg-[#cfe400] text-black py-4 rounded-[8px] font-bold font-display text-[14px] uppercase tracking-wide hover:bg-[#d9ef00] transition-all transform active:scale-[0.99] duration-200 shadow-[0_0_20px_rgba(207,228,0,0.1)] hover:shadow-[0_0_30px_rgba(207,228,0,0.2)]">
              Place Order
            </button>
          </div>
          </div>
        </div>
      </main>

      <Footer theme="dark" />
    </div>
  );
}
