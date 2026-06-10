import Link from "next/link";
import Navbar from "./components/shared/Navbar";
import Footer from "./components/shared/Footer";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col bg-black text-white">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-6 md:px-[124px] pt-[96px] pb-[80px]">
        <div className="max-w-[640px] text-center space-y-6">
          <p className="text-sm font-semibold tracking-[0.25em] uppercase text-[#cfe400]">
            404 • Page not found
          </p>
          <h1 className="text-[40px] md:text-[56px] font-bold leading-tight">
            This page drifted off the chart.
          </h1>
          <p className="text-[18px] text-gray-300">
            The URL you requested doesn&apos;t exist or has been moved. Head
            back to the dashboard and keep your trading journey on track.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-4">
            <Link
              href="/"
              className="bg-[#cfe400] text-[#161616] px-[32px] py-[14px] rounded-full font-semibold text-[16px] hover:bg-[#e5ff00] transition-colors"
            >
              Back to Home
            </Link>
            <Link
              href="/affiliate"
              className="text-sm text-gray-300 hover:text-[#cfe400] transition-colors"
            >
              Explore Affiliate Program
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
