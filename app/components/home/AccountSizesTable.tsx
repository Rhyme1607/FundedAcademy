"use client";

import React from "react";
import { Reveal } from "../shared/Reveal";

const SIZES = ["$5K", "$10K", "$25K", "$50K", "$100K", "$200K"];

export default function AccountSizesTable() {
  return (
    <Reveal
      animation="fade-up"
      className="flex flex-col items-center w-full max-w-[1240px] mt-[40px] px-4 md:px-0"
    >
      {/* Scrollable Container for Table */}
      <div className="w-full overflow-x-auto pb-4 scrollbar-hide">
        <div className="min-w-[900px] w-full overflow-hidden rounded-[16px] bg-transparent border border-[var(--olive-100)]">
          {/* Header */}
          <div className="flex items-center justify-between px-[20px] py-[15px] bg-[var(--olive-100)] rounded-t-[15px]">
            <h3 className="font-bold text-[18px] md:text-[21px] text-[#161616]">
              Account Sizes
            </h3>
            <div className="flex flex-1 justify-end gap-[10px] md:gap-[40px] items-center">
              {SIZES.map((size) => (
                <div key={size} className="w-[80px] md:w-[100px] text-center">
                  <span className="font-bold text-[20px] md:text-[30px] text-[#161616]">
                    {size}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Rows */}
          <div className="flex flex-col text-[14px] md:text-[16px]">
            <Row
              label="Daily Drawdown"
              values={["5%", "5%", "5%", "5%", "5%", "5%"]}
              isEven={false}
            />
            <Row
              label="Overall Drawdown"
              values={["10%", "10%", "10%", "10%", "10%", "10%"]}
              isEven={true}
            />
            <Row
              label="Phase 1 Profit Target"
              values={["7%", "7%", "7%", "7%", "7%", "7%"]}
              isEven={false}
            />
            <Row
              label="Phase 2 Profit target"
              values={["5%", "5%", "5%", "5%", "5%", "5%"]}
              isEven={true}
            />
            <Row
              label="Minimum trading days"
              subLabel="(for all phases)"
              values={["4%", "4%", "4%", "4%", "4%", "4%"]}
              isEven={false}
            />
            <Row
              label="Profit split"
              values={["80%", "80%", "80%", "80%", "80%", "80%"]}
              isEven={true}
            />

            {/* Complex Row: Swap-free price (Odd - Black) */}
            <div className="flex items-center justify-between p-[20px] bg-[#161616] border-b border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.02)] transition-colors">
              <span className="font-semibold text-[14px] md:text-[16px] text-white">
                Swap-free price
              </span>
              <div className="flex flex-1 justify-end gap-[10px] md:gap-[40px] items-center">
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$13.50/m</span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">
                    $63.80 or
                  </span>
                  <span className="font-medium text-white block">$24.20/m</span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$176 or</span>
                  <span className="font-medium text-white block">$54/m</span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">
                    $299.2 or
                  </span>
                  <span className="font-medium text-white block">
                    $103.40/m
                  </span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$495 or</span>
                  <span className="font-medium text-white block">$165/m</span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$935 or</span>
                  <span className="font-medium text-white block">
                    $312.40/m
                  </span>
                </div>
              </div>
            </div>

            <Row
              label="Payout"
              values={[
                "2 weeks",
                "2 weeks",
                "2 weeks",
                "2 weeks",
                "2 weeks",
                "2 weeks",
              ]}
              isEven={true}
            />

            {/* Big Info Row: News Trading (Odd - Black) */}
            <div className="flex items-start justify-between p-[20px] bg-[#161616] border-b border-[rgba(255,255,255,0.1)] hover:bg-[rgba(255,255,255,0.02)] transition-colors">
              <span className="font-semibold text-[14px] md:text-[16px] text-white mt-1">
                News Trading
              </span>
              <div className="flex flex-1 justify-end gap-[10px] md:gap-[40px] items-start">
                {SIZES.map((_, i) => (
                  <div key={i} className="w-[80px] md:w-[100px] text-center">
                    <span className="font-medium text-white leading-tight block">
                      Allowed during
                      <br />
                      challenge phases
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Price Row (Even - Lighter) */}
            <div className="flex items-center justify-between p-[20px] bg-[rgba(255,255,255,0.03)] hover:bg-[rgba(255,255,255,0.05)] transition-colors">
              <div className="flex flex-col">
                <span className="font-semibold text-[14px] md:text-[16px] text-white">
                  Price
                </span>
                <span className="text-[12px] text-[#b3b3b3]">
                  (Monthly payments stops
                  <br className="md:hidden" /> once the trader is funded)
                </span>
              </div>
              <div className="flex flex-1 justify-end gap-[10px] md:gap-[40px] items-center">
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$35 or</span>
                  <span className="font-medium text-white block">$12/m</span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$58 or</span>
                  <span className="font-medium text-white block">$22/m</span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$160 or</span>
                  <span className="font-medium text-white block">$54/m</span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$272 or</span>
                  <span className="font-medium text-white block">$94/m</span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$450 or</span>
                  <span className="font-medium text-white block">$150/m</span>
                </div>
                <div className="w-[80px] md:w-[100px] text-center">
                  <span className="font-medium text-white block">$850 or</span>
                  <span className="font-medium text-white block">$284/m</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <p className="mt-[24px] font-medium text-[16px] text-center text-white leading-[1.5] max-w-[900px]">
        With the Monthly Payment Plan, traders receive a{" "}
        <span className="text-[#d1cf6a]">
          free account at the end of each month
        </span>{" "}
        if they fail their current one. However, they can{" "}
        <span className="text-[#d1cf6a]">
          purchase a new challenge at a 10% discounted rate
        </span>{" "}
        to reset their account at any time.
      </p>
    </Reveal>
  );
}

function Row({
  label,
  subLabel,
  values,
  isEven,
}: {
  label: string;
  subLabel?: string;
  values: string[];
  isEven: boolean;
}) {
  return (
    <div
      className={`flex items-center justify-between p-[20px] border-b border-[rgba(255,255,255,0.1)] transition-colors hover:bg-[rgba(255,255,255,0.05)] ${
        isEven ? "bg-[rgba(255,255,255,0.03)]" : "bg-[#161616]"
      }`}
    >
      <div className="flex flex-col">
        <span className="font-semibold text-[14px] md:text-[16px] text-white">
          {label}
        </span>
        {subLabel && (
          <span className="text-[12px] text-[#b3b3b3]">{subLabel}</span>
        )}
      </div>
      <div className="flex flex-1 justify-end gap-[10px] md:gap-[40px] items-center">
        {values.map((val, i) => (
          <div key={i} className="w-[80px] md:w-[100px] text-center">
            <span className="font-medium text-[14px] md:text-[16px] text-white">
              {val}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
