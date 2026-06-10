import Image from "next/image";
import { Reveal } from "../shared/Reveal";

export default function WhyChoose() {
    return (
        <section className="py-20 bg-gray-50 relative z-10">
            <div className="container mx-auto px-6">
                <Reveal animation="fade-up">
                    <h2 className="font-display font-bold text-[40px] md:text-[50px] mb-16 text-center text-[#161616]">
                        Why Choose <span className="text-[#cfe400]">Funded Academy?</span>
                    </h2>
                </Reveal>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Feature 1 */}
                    <Reveal animation="fade-up" delay={200} className="p-8 rounded-3xl bg-white border border-black/5 hover:border-[#cfe400]/50 transition-colors group">
                        <div className="w-16 h-16 bg-[#cfe400]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#cfe400]/20 transition-colors">
                            <Image src="/academy/why-choose/04d295aa8b0a55c7d2a00935c1db7ce5f766fee2.svg" alt="Icon" width={32} height={32} className="invert" />
                        </div>
                        <h3 className="font-display font-bold text-2xl mb-4 text-[#161616]">Comprehensive Learning</h3>
                        <p className="text-[#161616]/60">From basics to advanced strategies, we cover everything you need to know.</p>
                    </Reveal>

                    {/* Feature 2 */}
                    <Reveal animation="fade-up" delay={300} className="p-8 rounded-3xl bg-white border border-black/5 hover:border-[#cfe400]/50 transition-colors group">
                        <div className="w-16 h-16 bg-[#cfe400]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#cfe400]/20 transition-colors">
                            <Image src="/academy/why-choose/0f48577a8b888996892324bf0a6f808a88bbd189.svg" alt="Icon" width={32} height={32} className="invert" />
                        </div>
                        <h3 className="font-display font-bold text-2xl mb-4 text-[#161616]">Expert Insights</h3>
                        <p className="text-[#161616]/60">Learn from experienced traders and industry professionals.</p>
                    </Reveal>

                    {/* Feature 3 */}
                    <Reveal animation="fade-up" delay={400} className="p-8 rounded-3xl bg-white border border-black/5 hover:border-[#cfe400]/50 transition-colors group">
                        <div className="w-16 h-16 bg-[#cfe400]/10 rounded-full flex items-center justify-center mb-6 group-hover:bg-[#cfe400]/20 transition-colors">
                            <Image src="/academy/why-choose/30ccd8ae20f437bd006672edb3b006ea3ed02049.svg" alt="Icon" width={32} height={32} className="invert" />
                        </div>
                        <h3 className="font-display font-bold text-2xl mb-4 text-[#161616]">Community Driven</h3>
                        <p className="text-[#161616]/60">Join a vibrant community of traders and grow together.</p>
                    </Reveal>
                </div>
            </div>
        </section>
    );
}
