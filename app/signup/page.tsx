"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const SignupImage = "/Signup/signup.jpg";
const Logo = "/Signup/logo.svg";

const GoogleIcon = "/Signup/google.svg";
const FacebookIcon = "/Signup/facebook.svg";
const AppleIcon = "/Signup/apple.svg";
const EyeIcon = "/eye.svg";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  return (
    <div className="flex min-h-screen w-full bg-white text-black">
      <div className="hidden lg:block lg:w-1/2 relative h-screen sticky top-0 overflow-hidden bg-(--olive-100)">
        <Image
          src={SignupImage}
          alt="Signup"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center p-8 lg:p-16">
        <div className="w-full max-w-[460px] flex flex-col gap-16">
          <div className="absolute top-5 left-5 w-[150px] lg:static lg:h-[30px] lg:w-[338px] relative">
            <Link href="/">
              <Image
                src={Logo}
                alt="Funded Academy"
                fill
                className="object-contain cursor-pointer"
                priority
              />
            </Link>
          </div>

          <div className="flex flex-col gap-8">
            <h1 className="text-2xl font-bold font-[Manrope] text-[#1d1d1d]">
              Create your account
            </h1>

            <div className="flex flex-col gap-12">
              <form
                className="flex flex-col gap-4"
                onSubmit={(e) => e.preventDefault()}
              >
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="First Name"
                    className="w-full bg-[#F5F5F5] rounded-lg px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-[#cfe400] transition-all"
                  />
                  <input
                    type="text"
                    placeholder="Last Name"
                    className="w-full bg-[#F5F5F5] rounded-lg px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-[#cfe400] transition-all"
                  />
                </div>

                <input
                  type="email"
                  placeholder="Email"
                  className="w-full bg-[#F5F5F5] rounded-lg px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-[#cfe400] transition-all"
                />

                <input
                  type="text"
                  placeholder="Date of Birth (MM/DD/YY)"
                  className="w-full bg-[#F5F5F5] rounded-lg px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-[#cfe400] transition-all"
                />

                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full bg-[#F5F5F5] rounded-lg px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-[#cfe400] transition-all"
                  />
                  <input
                    type="text"
                    className="w-full bg-[#F5F5F5] rounded-lg px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-[#cfe400] transition-all"
                    placeholder="Country"
                  />
                </div>

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter Password"
                    className="w-full bg-[#F5F5F5] rounded-lg px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-[#cfe400] transition-all pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    <Image
                      src={EyeIcon}
                      alt="Toggle password visibility"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </button>
                </div>

                <div className="relative">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    placeholder="Re-type Password"
                    className="w-full bg-[#F5F5F5] rounded-lg px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-[#cfe400] transition-all pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword((v) => !v)}
                    aria-label={
                      showConfirmPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                  >
                    <Image
                      src={EyeIcon}
                      alt="Toggle password visibility"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </button>
                </div>

                <input
                  type="text"
                  placeholder="Referral Code (optional)"
                  className="w-full bg-[#F5F5F5] rounded-lg px-4 py-4 text-sm outline-none focus:ring-1 focus:ring-[#cfe400] transition-all"
                />

                <label className="flex items-start gap-3 text-sm text-[#2c2d2d] select-none mt-2">
                  <input
                    type="checkbox"
                    className="mt-1 w-4 h-4 accent-[#161616]"
                    defaultChecked
                  />
                  <span>
                    I certify that I am over 18 years old and I have read and
                    accepted the Terms of Service and Privacy Policy provided by
                    Funded Academy.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-(--olive-100) text-[#161616] font-bold py-[18px] rounded-2xl text-[18px] tracking-[0.36px] mt-6 hover:opacity-90 transition-opacity"
                >
                  Register Now
                </button>
              </form>

              <div className="flex flex-col gap-4">
                <button className="flex items-center justify-center gap-6 w-full border-2 border-[#E2E2E2] rounded-full py-4 hover:bg-gray-50 transition-colors">
                  <Image src={GoogleIcon} alt="" width={24} height={24} />
                  <span className="font-bold text-sm text-[#161616]">
                    Continue with Google
                  </span>
                </button>
                <button className="flex items-center justify-center gap-6 w-full border-2 border-[#E2E2E2] rounded-full py-4 hover:bg-gray-50 transition-colors">
                  <Image src={FacebookIcon} alt="" width={24} height={24} />
                  <span className="font-bold text-sm text-[#161616]">
                    Continue with Facebook
                  </span>
                </button>
                <button className="flex items-center justify-center gap-6 w-full border-2 border-[#E2E2E2] rounded-full py-4 hover:bg-gray-50 transition-colors">
                  <Image src={AppleIcon} alt="" width={24} height={24} />
                  <span className="font-bold text-sm text-[#161616]">
                    Continue with Apple
                  </span>
                </button>
              </div>

              <div className="text-center text-sm text-[#2c2d2d] mt-2">
                <span>Already have an account? </span>
                <Link
                  href="/login"
                  className="text-[#1a3ac7] font-bold underline"
                >
                  Login
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
