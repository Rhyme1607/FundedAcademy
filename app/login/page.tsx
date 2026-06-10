"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const LoginImage = "/Login/login.jpg";
const Logo = "/Login/logo.svg";

const Checkbox = "/Login/checkbox.svg";
const CheckboxCheck = "/Login/checkbox_check.svg";
const EyeIcon = "/eye.svg";

const GoogleIcon = "/Login/google.svg";
const FacebookIcon = "/Login/facebook.svg";
const AppleIcon = "/Login/apple.svg";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);

  return (
    <div className="flex h-screen w-full bg-white text-black overflow-hidden">
      <div className="hidden lg:block lg:w-1/2 shrink-0 relative hover:opacity-90 transition-opacity duration-300">
        <Image
          src={LoginImage}
          alt="Login Hero"
          fill
          className="object-cover"
          priority
        />
      </div>

      <div className="flex-1 flex flex-col justify-center items-center px-8 py-16 lg:px-12">
        <div className="w-full max-w-[459px] flex flex-col gap-16">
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
            <h1 className="text-2xl font-bold leading-[1.2] font-[Manrope] text-[#1d1d1d]">
              Log in to Funded Academy
            </h1>

            <div className="flex flex-col gap-12">
              <form
                className="flex flex-col gap-4"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Enter Email"
                  className="w-full h-[62px] bg-[#F5F5F5] rounded-lg px-4 text-[14px] font-medium text-[#161616] placeholder:text-[#595959] placeholder:font-medium outline-none"
                />

                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter Password"
                    className="w-full h-[62px] bg-[#F5F5F5] rounded-lg pl-4 pr-[44px] text-[14px] font-medium text-[#161616] placeholder:text-[#595959] placeholder:font-medium outline-none"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="absolute right-[10px] top-1/2 -translate-y-1/2 p-1 text-[#595959]"
                  >
                    <span className="relative block size-6">
                      <Image
                        src={EyeIcon}
                        alt="Toggle password visibility"
                        fill
                        className="object-contain"
                      />
                    </span>
                  </button>
                </div>

                <div className="flex items-center justify-between py-2">
                  <button
                    type="button"
                    onClick={() => setRememberMe((v) => !v)}
                    className="flex items-center gap-2 py-2 pr-2 text-[#2c2d2d] select-none"
                  >
                    <span className="relative block size-6">
                      <Image
                        src={Checkbox}
                        alt=""
                        fill
                        className="object-contain"
                      />
                      {rememberMe ? (
                        <span className="absolute inset-[12.5%]">
                          <Image
                            src={CheckboxCheck}
                            alt=""
                            fill
                            className="object-contain"
                          />
                        </span>
                      ) : null}
                    </span>
                    <span className="text-[16px] font-medium">Remember me</span>
                  </button>

                  <button
                    type="button"
                    className="text-[16px] font-medium text-[#2c2d2d]"
                  >
                    Forgot Password?
                  </button>
                </div>
              </form>

              <button
                type="button"
                className="w-full bg-(--olive-100) text-[#161616] font-bold px-[45px] py-[18px] rounded-2xl text-[18px] tracking-[0.36px] hover:opacity-90 transition-opacity"
              >
                Login
              </button>

              <div className="flex flex-col gap-4">
                <button className="flex items-center justify-center gap-[26px] w-full border-2 border-[#E2E2E2] rounded-[24px] py-4 hover:bg-gray-50 transition-colors">
                  <Image src={GoogleIcon} alt="" width={24} height={24} />
                  <span className="font-bold text-[16px] leading-[1.2] text-[#161616]">
                    Continue with Google
                  </span>
                </button>
                <button className="flex items-center justify-center gap-[26px] w-full border-2 border-[#E2E2E2] rounded-[24px] py-4 hover:bg-gray-50 transition-colors">
                  <Image src={FacebookIcon} alt="" width={24} height={24} />
                  <span className="font-bold text-[16px] leading-[1.2] text-[#161616]">
                    Continue with Facebook
                  </span>
                </button>
                <button className="flex items-center justify-center gap-[26px] w-full border-2 border-[#E2E2E2] rounded-[24px] py-4 hover:bg-gray-50 transition-colors">
                  <Image src={AppleIcon} alt="" width={24} height={24} />
                  <span className="font-bold text-[16px] leading-[1.2] text-[#161616]">
                    Continue with Apple
                  </span>
                </button>
              </div>

              <p className="text-[16px] font-medium text-[#2c2d2d]">
                <span>Not on Funded Academy? </span>
                <Link
                  href="/signup"
                  className="text-[#1a3ac7] font-bold underline"
                >
                  Create an account
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
