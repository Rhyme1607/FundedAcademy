import Navbar from "../components/shared/Navbar";
import Footer from "../components/shared/Footer";
import Image from "next/image";

export default async function ArticlesPage() {
  "use cache";

  return (
    <div className="min-h-screen bg-[#fefff3] text-[#161616]">
      <Navbar theme="light" />

      {/* Main Content Container */}
      <main className="relative w-full max-w-[990px] mx-auto px-4 md:px-6 pt-[48px] md:pt-[72px] pb-[40px] md:pb-[80px] flex flex-col items-start bg-[#fefff3]">
        {/* Header Section */}
        <div className="w-full flex flex-col items-start mb-[40px] md:mb-[80px]">
          <div
            className="flex flex-col gap-[12px] md:gap-[20px] items-start w-full"
            data-node-id="6489:2711"
          >
            <p
              className="font-medium text-[14px] md:text-[18px] leading-[1.5] text-[#2c2d2d]"
              data-node-id="6489:2718"
            >
              Updated 27th Oct, 2025
            </p>
            <div className="flex flex-col items-start" data-node-id="6489:2712">
              <h1
                className="font-bold text-[24px] md:text-[30px] leading-[1.2] text-[#161616]"
                data-node-id="6489:2713"
              >
                Weekly Market Outlook – October 27th, 2025
              </h1>
            </div>
          </div>
        </div>

        {/* Summary Section from Node 6628:108 */}
        <div
          className="w-full bg-[#dfdabc] rounded-[16px] p-[20px] md:p-[30px] mb-[30px] md:mb-[40px] font-medium text-[16px] md:text-[18px] text-[#161616] leading-[1.5]"
          data-node-id="6628:108"
        >
          <div data-node-id="6628:106">
            <p className="font-bold mb-1 md:mb-0 leading-[1.2]">Summary</p>
            <p>
              Markets are pushing into November with renewed optimism. The
              long-discussed “melt-up” is taking shape as global policymakers
              pivot dovish.
            </p>
          </div>
        </div>

        {/* Article Body */}
        <div
          className="w-full text-[16px] md:text-[18px] leading-[1.5] text-[#2c2d2d] font-medium space-y-4 md:space-y-6 mb-[40px] md:mb-[60px]"
          data-node-id="6489:2716"
        >
          <p className="mb-0">
            Melt-Up Momentum, Fed’s Balancing Act, and the 1999 Echo
          </p>
          <p className="mb-0">
            Markets are pushing into November with renewed optimism. The
            long-discussed “melt-up” is taking shape as global policymakers
            pivot dovish, earnings hold up, and U.S.–China relations deliver an
            unexpected tailwind. Traders are split between chasing the rally or
            bracing for the reversal — and history, from 1999 to 2000, reminds
            us how thin that line can be.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            Market Overview: Melt-Up Mechanics and China’s Catalyst
          </p>
          <p className="mb-0">
            The week opened with a strong risk-on gap after Treasury Secretary
            Scott Bessent confirmed a framework agreement with China, removing
            Trump’s 100% tariff threat and delaying Beijing’s rare-earth
            licensing regime. Asian equities climbed +1%, while U.S. indices
            followed suit — shipping, industrials, and commodity-linked plays
            led early gains.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            The rally also lifted Asian currencies like the Won, Aussie, and
            Kiwi, reflecting renewed confidence in China-proxy trades. Trump
            called it a “successful transaction,” and markets took it as a green
            light for the risk-on rotation even as semiconductors and Taiwan
            exposure remained conspicuously absent from the move.
          </p>
          <p className="mb-0">
            Trump’s capex policy — allowing 100% expensing in year one —
            continues to turbocharge tech and AI investment. While the benefits
            are front-loaded, the spending surge has become a self-reinforcing
            profit machine for hyperscalers and infrastructure players.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            Meanwhile, Miran at the Fed is hammering the same message he has
            pushed for months “shelter inflation is overstated.” With Owner’s
            Equivalent Rent posting its lowest reading since 2021, Miran argues
            CPI could soon show 0% or even negative shelter prints, giving the
            Fed ample justification for a deeper cut.
          </p>
          <p className="mb-0">
            Oil remains a geopolitical hinge point. Trump’s sanctions on Russia
            tightened supply, while China’s demand uptick added fuel to the
            move. Still, WTI’s 65–68 range remains the zone to watch for
            confirmation of a longer-term recovery.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p>
            Gold, by contrast, is battling fading momentum. The $4,000 support
            has so far held, but a break could open 3,800–3,550. Traders remain
            split between seeing this as a healthy consolidation or the prelude
            to a deeper flush.
          </p>
        </div>

        {/* Feature Image - Moved to bottom as requested */}
        <div className="relative w-full aspect-[16/9] mb-[40px] md:mb-[60px]">
          {/* Using the SVG provided in public/articles */}
          <Image
            src="/articles/image.svg"
            alt="Market Outlook Graph"
            fill
            className="object-contain object-left"
            priority
          />
        </div>

        {/* Remaining Article Content from Node 6628:109 */}
        <div
          className="w-full text-[16px] md:text-[18px] leading-[1.5] text-[#2c2d2d] font-medium space-y-4 md:space-y-6"
          data-node-id="6628:109"
        >
          <p className="mb-0">Macro & Policy Watch: The Central Bank Cluster</p>
          <p className="mb-0">
            This week brings a policy overload Fed, BoC, ECB, and BoJ all meet
            within 72 hours. The consensus calls for the BoC to cut 25bps first,
            followed by the Fed’s likely 25bps move. Yet Miran’s lobbying for
            50bps has put the hawks on the defensive.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            The political backdrop is also shaping monetary policy. Trump’s
            shortlist for the next Fed Chair Waller, Rieder, Hassett, Warsh,
            Bowman signals continuity in dovish thinking, with Powell’s tenure
            expiring in May. The coming weeks will decide whether the Fed
            reopens the door to balance-sheet expansion after months of QT
            tapering.
          </p>
          <p className="mb-0">
            Elsewhere, Europe’s inflation remains stubbornly high while Japan’s
            pro-growth push under PM Takaichi keeps the BoJ under pressure to
            normalise rates. Canada looks set to cut ahead of the Fed,
            underscoring the coordinated global easing trend.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            Yields below 4% across the U.S. curve have reawakened
            “carry-seeking” behaviour — from bonds to crypto — while volatility
            remains contained. The setup looks increasingly similar to the
            late-stage liquidity melt-ups of 1998–2000: policy support,
            improving risk appetite, and complacent volatility levels.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            Technical & Sentiment Breakdown: Momentum Rules the Tape
          </p>
          <p className="mb-0">
            Price action confirms what sentiment suggests — momentum is back in
            control. After last week’s hesitation, indices broke out with
            conviction. The S&P 500 opened the week at new highs, leaving
            traders focused on the classic “buy the first pullback after
            breakout” strategy.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            The VIX sliding back to the mid-16s is a major technical tailwind.
            This zone triggers volatility-control flows from systematic funds,
            which in turn adds mechanical demand for equities.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            Breadth is improving as the SPX Equal-Weight Index (SPX-EW) rises
            alongside the main index — a rare alignment that signals
            participation beyond the mega-caps. Yet positioning remains
            concentrated in the MAG7, according to GS Prime data, leaving
            markets vulnerable to sharp flow reversals if any of these giants
            disappoint.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            The Fed’s anticipated rate cut, positive gamma dynamics, and light
            hedging activity all point to limited near-term downside — though
            stretched leverage levels mean any surprise miss could amplify
            volatility.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            Last Week’s Recap: Earnings, Inflation, and Asia’s Pulse
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            Markets kicked off cautiously but rallied into Friday as softer
            data, improving China sentiment, and dovish Fed commentary aligned.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">Key Highlights:</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              Macro: U.S. CPI confirmed cooling inflation; Miran’s “shelter
              collapse” thesis gained traction as rent components fell sharply.
            </li>
            <li>
              China: Nominal GDP remains propped up by deflation math, while
              fixed asset investment continues to slide. Beijing’s policy
              support is lagging behind economic reality.
            </li>
            <li>
              Earnings: 34% of the S&P 500 reported; 87.4% beat estimates, the
              best showing in four years. EPS growth +10.4% YoY (11.2%
              ex-energy).
            </li>
            <li>
              Commodities: Gold pulled back but remains structurally bullish as
              yields soften. Silver mirrored the volatility before stabilising.
            </li>
            <li>
              Crypto: Midweek volatility looked like a shakeout; institutions
              continue accumulating below key resistance.
            </li>
            <li>
              Oil: WTI remains range-bound; traders are watching for
              confirmation above 68 to sustain momentum.
            </li>
          </ul>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">The Week Ahead: Policy and Earnings Heatmap</p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">
            Four major central bank meetings and a dense earnings calendar
            dominate the week ahead. Traders face a volatility cluster, with
            policy pivots, Q3 tech results, and global inflation data all set to
            test the “melt-up” narrative.
          </p>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">Monday, Oct 27</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>New Zealand: Labour Day (Holiday)</li>
            <li>China: Industrial Profits YTD +0.9%</li>
            <li>Germany: Ifo Business Climate 87.7</li>
            <li>U.S.: Durable Goods Orders -2.7%</li>
          </ul>
          <p className="mb-0">&nbsp;</p>
          <p className="mb-0">Tuesday, Oct 28</p>
          <ul className="list-disc pl-5 space-y-1">
            <li>Germany: GfK Consumer Confidence (Nov) -22.3</li>
            <li>Italy: Business & Consumer Confidence (Oct)</li>
            <li>
              U.S.: House Price Index, CB Consumer Confidence, Richmond Fed
              Index
            </li>
          </ul>
        </div>

        {/* Separator Line Node 6628:126 */}
        <div
          className="w-full h-[1px] bg-[#161616] my-[40px] md:my-[60px]"
          data-node-id="6628:126"
        ></div>

        {/* Related Articles Section */}
        <div className="w-full flex flex-col gap-[30px] md:gap-[40px] mb-[60px] md:mb-[80px]">
          <h2
            className="font-bold text-[24px] md:text-[30px] leading-[1.2] text-[#161616]"
            data-node-id="6489:2720"
          >
            Related Articles
          </h2>

          <div
            className="w-full flex flex-col gap-[24px] md:gap-[33px]"
            data-node-id="6489:2721"
          >
            {/* Article Card 1 */}
            <div
              className="w-full flex flex-col md:flex-row justify-between items-start md:items-center pb-[30px] md:pb-[40px] border-b border-[#161616]"
              data-node-id="6489:2722"
            >
              <div className="flex flex-col gap-[8px] max-w-full md:max-w-[370px]">
                <p className="font-medium text-[18px] md:text-[21px] leading-[1.2] text-[#161616]">
                  Blog Title
                </p>
                <p className="font-medium text-[13px] md:text-[14px] leading-[1.5] text-[#161616]">
                  Markets are pushing into November with renewed optimism. The
                  long-discussed “melt-up” is taking shape as global
                  policymakers pivot dovish....
                </p>
              </div>
              <button className="mt-4 md:mt-0 px-[24px] py-[12px] rounded-[8px] border border-[#161616] font-semibold text-[14px] leading-none text-[#161616] tracking-[0.28px] w-full md:w-auto text-center">
                Read More
              </button>
            </div>

            {/* Article Card 2 */}
            <div
              className="w-full flex flex-col md:flex-row justify-between items-start md:items-center pb-[30px] md:pb-[40px] border-b border-[#161616]"
              data-node-id="6628:112"
            >
              <div className="flex flex-col gap-[8px] max-w-full md:max-w-[370px]">
                <p className="font-medium text-[18px] md:text-[21px] leading-[1.2] text-[#161616]">
                  Blog Title
                </p>
                <p className="font-medium text-[13px] md:text-[14px] leading-[1.5] text-[#161616]">
                  Markets are pushing into November with renewed optimism. The
                  long-discussed “melt-up” is taking shape as global
                  policymakers pivot dovish....
                </p>
              </div>
              <button className="mt-4 md:mt-0 px-[24px] py-[12px] rounded-[8px] border border-[#161616] font-semibold text-[14px] leading-none text-[#161616] tracking-[0.28px] w-full md:w-auto text-center">
                Read More
              </button>
            </div>

            {/* Article Card 3 */}
            <div
              className="w-full flex flex-col md:flex-row justify-between items-start md:items-center pb-[30px] md:pb-[40px] border-b border-[#161616]"
              data-node-id="6628:118"
            >
              <div className="flex flex-col gap-[8px] max-w-full md:max-w-[370px]">
                <p className="font-medium text-[18px] md:text-[21px] leading-[1.2] text-[#161616]">
                  Blog Title
                </p>
                <p className="font-medium text-[13px] md:text-[14px] leading-[1.5] text-[#161616]">
                  Markets are pushing into November with renewed optimism. The
                  long-discussed “melt-up” is taking shape as global
                  policymakers pivot dovish....
                </p>
              </div>
              <button className="mt-4 md:mt-0 px-[24px] py-[12px] rounded-[8px] border border-[#161616] font-semibold text-[14px] leading-none text-[#161616] tracking-[0.28px] w-full md:w-auto text-center">
                Read More
              </button>
            </div>
          </div>
        </div>
      </main>

      <Footer theme="light" />
    </div>
  );
}
