import React from "react";
import EthUnitConverter from "@/components/converter/EthUnitConverter";
import AdSlot from "@/components/AdSlot";

export default function Home() {
  return (
    <main className="flex-1 flex flex-col container mx-auto px-4 py-8 md:py-12 gap-12">
      {/* Hero Section */}
      <section className="text-center max-w-3xl mx-auto mb-4">
        <h2 className="text-4xl md:text-5xl font-bold font-outfit text-white mb-4 tracking-tight">
          The Ultimate Web3 <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-500">
            Conversion Suite
          </span>
        </h2>
        <p className="text-lg text-slate-400">
          Instantly convert Ethereum units, check live crypto prices, and calculate gas fees with our edge-powered toolset.
        </p>
      </section>

      {/* Top Hero Ad Slot */}
      <section aria-label="Advertisement" className="w-full flex justify-center">
        <AdSlot slotId="hero-top-slot" type="hero" />
      </section>

      {/* Main Interactive Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        <div className="lg:col-span-2 space-y-8" id="converter">
          <EthUnitConverter />
          
          {/* SEO Content: What is Gwei */}
          <article className="prose prose-invert prose-emerald max-w-none bg-slate-900/40 p-6 md:p-8 rounded-xl border border-slate-800">
            <h3 className="text-2xl font-bold font-outfit text-white mb-4">What is Gwei and How is Gas Calculated in Ethereum?</h3>
            <p className="text-slate-300 leading-relaxed">
              <strong>Gwei</strong> is a denomination of the cryptocurrency Ether (ETH), used on the Ethereum network to denote gas prices. The name itself is a contraction of "giga-wei", representing 1,000,000,000 wei. Because typical gas prices are a fraction of a single Ether, quoting them in Gwei is far more convenient than quoting them in ETH (which would involve many leading zeros).
            </p>
            
            <AdSlot slotId="in-article-1" type="in-article" />
            
            <h4 className="text-xl font-bold text-white mt-6 mb-3">Calculating Gas Fees</h4>
            <p className="text-slate-300 leading-relaxed">
              Gas on the Ethereum network is calculated by multiplying the gas limit by the gas price. The gas limit is the maximum amount of computational work you are willing to pay for a transaction to be executed. The gas price (now composed of a base fee and a priority fee or tip) is what you pay per unit of gas, typically measured in Gwei.
            </p>
            <p className="text-slate-300 leading-relaxed mt-2">
              For example, if a standard transfer requires a 21,000 gas limit and the base fee is 20 Gwei with a priority fee of 2 Gwei, the total cost would be: <br/>
              <code>21,000 * 22 Gwei = 462,000 Gwei</code> (or 0.000462 ETH).
            </p>
          </article>
        </div>

        {/* Sidebar */}
        <aside className="sticky top-24 flex flex-col gap-8">
          <div className="bg-slate-900/60 border border-slate-800 rounded-xl p-6">
            <h3 className="font-bold text-lg text-white mb-2">Live Crypto to Fiat</h3>
            <p className="text-sm text-slate-400 mb-4">API integration powered by edge computing. (Coming soon)</p>
            <div className="h-32 bg-slate-950/50 rounded-lg flex items-center justify-center border border-slate-800 border-dashed">
              <span className="text-slate-500 font-medium">Crypto/Fiat Tool Placeholder</span>
            </div>
          </div>
          
          <AdSlot slotId="sidebar-sticky" type="sidebar" />
        </aside>
      </div>

      {/* SEO Content: FAQ Accordion */}
      <section id="faq" className="mt-12 bg-slate-900/40 p-6 md:p-10 rounded-2xl border border-slate-800">
        <h3 className="text-3xl font-bold font-outfit text-white mb-8 text-center">Frequently Asked Questions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
            <h4 className="font-bold text-emerald-400 mb-2">What is Gwei?</h4>
            <p className="text-sm text-slate-300 leading-relaxed">Gwei is a denomination of the cryptocurrency Ether (ETH), used on the Ethereum network to denote gas prices. 1 Gwei is equal to 0.000000001 ETH.</p>
          </div>
          <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
            <h4 className="font-bold text-emerald-400 mb-2">How do I convert Wei to Ether?</h4>
            <p className="text-sm text-slate-300 leading-relaxed">To convert Wei to Ether, divide the amount in Wei by 10^18, as 1 Ether equals 1 quintillion Wei.</p>
          </div>
          <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
            <h4 className="font-bold text-emerald-400 mb-2">Is ConvertWeb3 free to use?</h4>
            <p className="text-sm text-slate-300 leading-relaxed">Yes, ConvertWeb3 is completely free to use for all your cryptocurrency unit and fiat conversion needs.</p>
          </div>
          <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
            <h4 className="font-bold text-emerald-400 mb-2">How accurate are the conversions?</h4>
            <p className="text-sm text-slate-300 leading-relaxed">Our Ethereum unit converter provides mathematically precise conversions. Our fiat rates are fetched from real-time APIs.</p>
          </div>
          <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
            <h4 className="font-bold text-emerald-400 mb-2">What is Finney?</h4>
            <p className="text-sm text-slate-300 leading-relaxed">Finney is a denomination of Ether. 1 Finney is equal to 0.001 Ether, or 10^15 Wei. It is named after cryptographer Hal Finney.</p>
          </div>
          <div className="bg-slate-950 p-5 rounded-lg border border-slate-800">
            <h4 className="font-bold text-emerald-400 mb-2">Are you tracking my data?</h4>
            <p className="text-sm text-slate-300 leading-relaxed">We do not store your conversion data. Analytics and cookies are managed exclusively via Google AdSense policies.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
