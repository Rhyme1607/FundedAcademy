"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import Logo from "../Logo";

interface FooterProps {
  theme?: "dark" | "light";
}

export default function Footer({ theme = "dark" }: FooterProps) {
  const currentYear =
    typeof window === "undefined" ? "" : new Date().getFullYear();
  const isLight = theme === "light";

  return (
    <footer
      className={`w-full pt-[60px] pb-10 transition-colors duration-300 ${
        isLight
          ? "bg-white text-[var(--black-100)]"
          : "bg-[var(--black-100)] text-white"
      }`}
    >
      <div className="max-w-[1189px] mx-auto px-5 md:px-[126px] flex flex-col gap-[48px]">
        {/* Top row: logo + navigation columns */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-10">
          <div className="flex items-center">
            <Link
              href="/"
              className={isLight ? "text-[var(--black-100)]" : "text-white"}
            >
              <Logo />
            </Link>
          </div>

          <div className="flex flex-wrap gap-[60px] text-[14px] font-medium leading-[1.5]">
            <div className="flex flex-col gap-[20px]">
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                Home
              </Link>
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                How it Works
              </Link>
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                Programs
              </Link>
            </div>
            <div className="flex flex-col gap-[20px]">
              <Link
                href="/about"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                About
              </Link>
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                Affiliate
              </Link>
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                Academy
              </Link>
            </div>
            <div className="flex flex-col gap-[20px]">
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                Terms of Service
              </Link>
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                Refund Policy
              </Link>
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                Privacy Policy
              </Link>
            </div>
            <div className="flex flex-col gap-[20px]">
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                Contact Us
              </Link>
              <Link
                href="/"
                className="hover:text-[var(--olive-100)] transition-colors"
              >
                Join Discord
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer block */}
        <div className="text-[12px] leading-[1.5] text-[#9E9E9E] space-y-4">
          <p className="font-medium">Important Information & Disclaimer</p>

          <div className="space-y-2">
            <p className="font-medium">Simulated Trading Environment</p>
            <p>
              All accounts provided by FundingPips are demo accounts operating
              exclusively in a simulated trading environment. No actual trades
              are executed on live financial markets. The services we offer are
              designed for educational and evaluation purposes only.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-medium">No Investment Services</p>
            <p>
              The simulated trading services are provided by FundingPips Corp.
              All content published and distributed by FundingPips and its
              related entities (collectively, the &quot;Company&quot;) is for
              general information only.
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>The Company does not provide investment advice.</li>
              <li>
                The Company does not solicit or recommend the purchase or sale
                of any financial instruments, securities, or funds.
              </li>
              <li>
                The Company does not act as a broker, custodian, or financial
                intermediary.
              </li>
            </ul>
          </div>

          <div className="space-y-2">
            <p>
              Participation in any of our programs is entirely voluntary, and
              all fees paid to the Company are strictly service fees. Program
              fees are not deposits, do not represent client funds, and should
              not be considered investments under any circumstances. These fees
              are non-refundable once paid, except where required by applicable
              laws, and they do not earn interest, returns, or profit sharing of
              any kind. Instead, all program fees are applied toward the
              Company&apos;s operational and administrative expenses, including
              but not limited to staffing, technology infrastructure, platform
              development and maintenance, software licensing, risk management
              systems, customer support, and other business-related costs.
              Payment of program fees does not create any fiduciary duty,
              custodial relationship, or investment arrangement between
              participants and the Company, and participants should understand
              that such fees provide access only to simulated trading
              evaluations and related services in a demo environment.
            </p>
          </div>

          <p>
            Nothing on this website or in our programs constitutes an offer to
            buy or sell futures, options, CFDs, forex, stocks, or any other
            financial instruments. All results displayed are based on simulated
            trading performance. Past simulated performance is not necessarily
            indicative of future results.
          </p>

          <div className="space-y-2">
            <p className="font-medium">General Risk Warning</p>
            <p>
              Trading financial markets involves substantial risk of loss. Even
              in a simulated environment, strategies tested under leveraged
              conditions may result in outcomes that do not reflect real-world
              execution. You should carefully consider your objectives, level of
              experience, and risk tolerance before participating.
            </p>
          </div>

          <div className="space-y-2">
            <p className="font-medium">Corporate & Related Entities</p>
            <p>
              FundingPips Corp is a limited liability company incorporated under
              the laws of the Comoros Union with company number: HY01223081,
              having its registered address at Bonovo Road, Fomboni Island of
              Mohéli, Comoros Union. The Company holds an International
              Brokerage and Clearing House License, Ibc Regulation Act 2014
              (License No. Bfx2024004).
            </p>
            <p>
              Note: Although licensed, FundingPips Corp does not conduct
              brokerage services or offer real trading accounts on this website.
              Its services are limited to simulated trading programs.
            </p>
            <p>
              Restrictions: Services are not offered to residents of certain
              jurisdictions, including countries on the FATF and EU/UN sanctions
              lists, Vietnam and UAE.
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className={`flex flex-col md:flex-row items-center justify-between gap-4 text-[14px] font-medium pt-4 border-t ${
            isLight
              ? "text-[var(--black-100)] border-[#E5E5E5]"
              : "text-white border-[#2C2D2D]"
          }`}
        >
          <p className="text-center md:text-left">
            Funded Academy, 85 Willow Road, Menlo Park, CA 94025. ©{" "}
            <span suppressHydrationWarning>{currentYear}</span> Funded Academy.
            All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <button
              type="button"
              aria-label="Twitter"
              className="w-6 h-6 flex items-center justify-center"
            >
              <Image
                src="/pajamas_twitter.svg"
                alt="Twitter"
                width={24}
                height={24}
                className={isLight ? "invert" : ""}
              />
            </button>
            <button
              type="button"
              aria-label="LinkedIn"
              className="w-6 h-6 flex items-center justify-center"
            >
              <Image
                src="/mdi_linkedin.svg"
                alt="LinkedIn"
                width={24}
                height={24}
                className={isLight ? "invert" : ""}
              />
            </button>
            <button
              type="button"
              aria-label="YouTube"
              className="w-6 h-6 flex items-center justify-center"
            >
              <Image
                src="/mdi_youtube.svg"
                alt="YouTube"
                width={24}
                height={24}
                className={isLight ? "invert" : ""}
              />
            </button>
            <button
              type="button"
              aria-label="Instagram"
              className="w-6 h-6 flex items-center justify-center"
            >
              <Image
                src="/mdi_instagram.svg"
                alt="Instagram"
                width={24}
                height={24}
                className={isLight ? "invert" : ""}
              />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
