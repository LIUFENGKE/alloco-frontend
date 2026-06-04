import { X } from "lucide-react";
import type { ReactNode } from "react";

const trustItems = [
  {
    documentDescription:
      "A public disclosure document for Alloco ETP / ETF-style products. It explains the product scope, structure, access routes, fees, NAV logic, liquidity mechanics, reporting and principal limitations.",
    documentId: "prospectus-preview",
    icon: "/images/products/icon/prospectus.svg",
    title: "Prospectus",
    subtitle: "Core structure",
    meta: "Offering terms",
  },
  {
    documentDescription:
      "A public risk disclosure document for Alloco ETP / ETF-style products. It summarizes major market, liquidity, NAV, custody, counterparty, technology, legal and user-responsibility risks.",
    documentId: "risk-disclosures-preview",
    icon: "/images/products/icon/risk.svg",
    title: "Risk Disclosures",
    subtitle: "Risk framework",
    meta: "Material risks",
  },
  {
    documentDescription:
      "A methodology document describing calculation logic, data inputs, pricing rules, NAV states, report cadence, risk controls and exception handling for Alloco products.",
    documentId: "nav-methodology-preview",
    icon: "/images/products/icon/nav.svg",
    title: "NAV Methodology",
    subtitle: "Valuation rules",
    meta: "Pricing logic",
  },
  {
    documentDescription:
      "A public disclosure document explaining possible asset safekeeping, segregation, reconciliation and operational-control arrangements for Alloco products.",
    documentId: "custody-overview-preview",
    icon: "/images/products/icon/custoday.svg",
    title: "Custody Overview",
    subtitle: "Safekeeping model",
    meta: "Asset controls",
  },
] as const;

function DocumentModal({
  children,
  description,
  id,
  title,
}: {
  children: ReactNode;
  description: ReactNode;
  id: string;
  title: string;
}) {
  const titleId = `${id}-title`;

  return (
    <div
      id={id}
      role="dialog"
      aria-modal="true"
      aria-labelledby={titleId}
      className="product-document-modal fixed inset-0 z-[90] bg-black/70 text-[#111111] backdrop-blur-[2px]"
    >
      <a href="#trust-documents" aria-label="Close document preview" className="absolute inset-0 cursor-default" />
      <article className="relative mx-auto my-[clamp(14px,2vw,30px)] flex h-[calc(100vh-40px)] w-[min(96vw,1560px)] flex-col overflow-hidden rounded-[clamp(28px,3vw,54px)] border border-black/10 bg-white/95 shadow-[0_38px_110px_rgba(0,0,0,0.45)]">
        <header className="border-b border-black/10 px-[clamp(28px,4vw,70px)] pb-[6vw] md:pb-[1.5vw] pt-[clamp(28px,3.5vw,58px)]">
          <div className="flex items-start justify-between gap-8">
            <div>
              <p className="flex items-center gap-2 md:gap-3 text-[3vw] xs:text-[2vw] md:text-[0.8vw] font-semibold uppercase tracking-[0.1em] text-black/30">
                <span className="h-[3vw] w-[3vw] xs:h-[1.5vw] xs:w-[1.5vw] md:h-3 md:w-3 rounded-full bg-[#9BFF36] shadow-[0_0_18px_rgba(155,255,54,0.8)]" />
                Document Preview 
              </p>
              <h3 id={titleId} className="mt-3 md:mt-6 text-[8.5vw] xs:text-[6.5vw] md:text-[3.5vw] font-semibold leading-none tracking-[-0.06em] md:tracking-[-0.085em] text-black">
                {title}
              </h3>
              <p className="mt-3 md:mt-6 md:max-w-[1180px] text-[4.5vw] xs:text-[3vw] md:text-[1.3vw] font-normal leading-[1.32] tracking-[-0.04em] text-black/50">
                {description}
              </p>
            </div>

            <a
              href="#trust-documents"
              aria-label="Close document preview"
              className="flex h-[8vw] w-[8vw] md:h-[3vw] md:w-[3vw] shrink-0 items-center justify-center rounded-[8px] md:rounded-[22px] border border-black/10 bg-black/[0.035] text-black/60 transition-colors duration-300 hover:bg-black/10 hover:text-black"
            >
              <X
                aria-hidden="true"
                className="h-[4vw] w-[4vw] md:h-[1.5vw] md:w-[1.5vw]"
                strokeWidth={3}
              />
            </a>
          </div>
        </header>

        <div className="product-document-scroll overflow-y-auto px-[clamp(28px,4vw,70px)] py-[6vw] md:py-[2vw]">
          {children}
        </div>
      </article>
    </div>
  );
}

export default function ProductTrustSection() {
  const [prospectus, riskDisclosures, navMethodology, custodyOverview] = trustItems;

  return (
    <section id="trust-documents" className="relative overflow-hidden bg-black px-6 py-[10vw] md:py-[clamp(96px,13vw,176px)] text-white md:px-[10vw]">
      <div className="mx-auto w-full">
        <h2 className="product-reveal animate-[product-copy-rise_850ms_cubic-bezier(0.16,1,0.3,1)_forwards] text-[7vw] md:text-[5.2vw] lg:text-[4vw] font-normal leading-none tracking-[-0.065em] opacity-0 motion-reduce:animate-none motion-reduce:opacity-100">
          Trust &amp; Transparency
        </h2>

        <div className="product-reveal mt-8 overflow-hidden rounded-[18px] border border-white/15 bg-[#0e0e0e] opacity-0 animate-[product-copy-rise_850ms_cubic-bezier(0.16,1,0.3,1)_forwards] motion-reduce:animate-none motion-reduce:opacity-100 md:hidden">
          {trustItems.map((item, index) => (
            <a
              key={item.title}
              href={`#${item.documentId}`}
              className="group flex min-h-[26vw] cursor-pointer items-center gap-5 border-b border-white/10 px-[5vw] py-6 transition-colors duration-300 last:border-b-0 hover:bg-white/[0.09]"
            >
              <span className="flex h-[14vw] w-[14vw] shrink-0 items-center justify-center rounded-[10px] bg-white/[0.08] transition-colors duration-300 group-hover:bg-white/[0.12]">
                <img src={item.icon} alt="" width={42} height={42} className="h-[8vw] w-[8vw] object-contain" />
              </span>
              <span className="min-w-0">
                <span className="block text-[5vw] font-bold leading-none text-white">
                  {item.title}
                </span>
                <span className="mt-3 block text-[3.6vw] font-normal leading-none tracking-[0.04em] text-[#6E737A]">
                  {item.subtitle}
                </span>
                <span
                  className={`mt-1 block text-[3.6vw] font-normal leading-none tracking-[-0.02em] text-[#6E737A] group-hover:text-white`}
                >
                  {item.meta} · Click to read
                </span>
              </span>
            </a>
          ))}
        </div>

        <div className="mt-[clamp(42px,4.6vw,62px)] hidden gap-6 md:grid lg:grid-cols-2">
          {trustItems.map((item, index) => (
            <a
              key={item.title}
              href={`#${item.documentId}`}
              className="product-reveal group flex  min-h-[220px] cursor-pointer animate-[product-copy-rise_850ms_cubic-bezier(0.16,1,0.3,1)_forwards] flex-col rounded-[28px] border border-white/15 bg-[linear-gradient(135deg,rgba(255,255,255,0.105),rgba(255,255,255,0.045))] px-[clamp(22px,2vw,30px)] py-[clamp(22px,2vw,30px)] opacity-0 shadow-[0_24px_70px_rgba(0,0,0,0.46)] transition-colors duration-300 hover:border-white/28 hover:bg-[radial-gradient(circle_at_72%_16%,rgba(155,255,54,0.16),rgba(155,255,54,0.055)_24%,rgba(255,255,255,0.07)_54%,rgba(255,255,255,0.04)_100%)] motion-reduce:animate-none motion-reduce:opacity-100"
              style={{ animationDelay: `${120 + index * 90}ms` }}
            >
              <div className="flex items-start gap-[clamp(20px,2vw,28px)]">
                <span className="flex md:h-[6vw] md:w-[6vw] lg:h-[4.2vw] lg:w-[4.2vw] shrink-0 items-center justify-center rounded-[1.5vw] border border-white/15 bg-white/[0.045] transition-colors duration-300 group-hover:border-white/28">
                  <img src={item.icon} alt="" width={42} height={42} className="md:h-[3vw] md:w-[3vw] lg:h-[2vw] lg:w-[2vw] object-contain" />
                </span>
                <div className="pt-2">
                  <h3 className="text-[2.6vw] lg:text-[1.5vw] font-bold leading-none ">
                    {item.title}
                  </h3>
                  <p className="mt-[0.5vw] text-[1.5vw] lg:text-[1vw] font-normal tracking-[-0.02em] text-[#FFFFFF6B]">
                    {item.subtitle}
                  </p>
                </div>
              </div>

              <div className="mt-auto flex items-center justify-between border-t border-white/15 pt-6 text-[1.5vw] lg:text-[0.9vw] text-white/42">
                <span className="text-[#FFFFFF6B]">{item.meta}</span>
                <span className="inline-flex text-[#FFFFFFD1] items-center gap-3 font-semibold text-white/82">
                  Click to read
                  <img
                    src="/images/products/icon/earth2.svg"
                    alt=""
                    width={20}
                    height={20}
                    className="h-5 w-5 object-contain"
                  />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>

      <DocumentModal
        id={prospectus.documentId}
        title={prospectus.title}
        description={prospectus.documentDescription}
      >
            <section>
              <p className="text-[3.6vw] xs:text-[1.5vw] md:text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                Important Notice
              </p>
              <div className="mt-3 md:mt-7 rounded-[16px] md:rounded-[28px] border border-[#dce8d2] bg-[#f2fbe9] px-[clamp(24px,3vw,42px)] py-[4vw] md:py-[clamp(20px,2.4vw,34px)] text-[4.5vw] xs:text-[3vw] md:text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                This document is for product and risk disclosure purposes only. It is not a securities prospectus,
                fund offering memorandum, investment recommendation, legal advice, tax advice, accounting advice or a
                promise of return in any jurisdiction. Product prices may fluctuate, and users may lose part or all of
                their capital.
              </div>
              <p className="mt-3 md:mt-6 text-[4.5vw] xs:text-[3vw] md:text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Users should review the relevant product page, prospectus, risk disclosures, NAV methodology, custody
                overview, terms of use, privacy policy and any applicable product supplement before accessing,
                subscribing for, purchasing, holding, transferring or redeeming any Alloco product.
              </p>
            </section>

            <section className="mt-4 md:mt-10 border-t border-black/10 pt-6 md:pt-10">
              <p className="text-[3.6vw] md:text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                1. Platform Overview
              </p>
              <div className="mt-3 md:mt-6 space-y-4 md:space-y-7 text-[4.5vw] md:text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Alloco is financial product issuance and access infrastructure for internet-native markets. Its
                  objective is to convert market narratives, professional insights, investment themes, asset baskets,
                  quantitative strategies and risk exposures into ETP / ETF-style products with clear rules, valuation,
                  tradability, creation and redemption, and risk disclosure.
                </p>
                <p>
                  Alloco is not a single fund product and not merely a trading front end. It provides product definition
                  templates, basket and strategy modeling, NAV / iNAV / Risk NAV systems, onchain share records,
                  subscription and redemption flows, DEX / RFQ / AP / broker access routes, and supporting disclosure
                  infrastructure.
                </p>
              </div>
            </section>

            <section className="mt-10 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                2. Product Scope
              </p>
              <div className="mt-6 space-y-7 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Products may reference crypto-native markets, tokenized assets, equity baskets, commodities, rates,
                  thematic exposures or multi-asset strategies. Each product should define its eligible assets, rules,
                  fees, valuation source, rebalancing process, liquidity path and redemption constraints.
                </p>
                <p>
                  Product materials should be read together with the relevant risk disclosures and custody overview.
                  Access may be limited by jurisdiction, eligibility, liquidity conditions, operational controls or
                  smart contract restrictions.
                </p>
              </div>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[30%] px-6 py-4 font-semibold">Product Type</th>
                      <th className="px-6 py-4 font-semibold">Examples</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Crypto-native products", "Digital assets, stablecoins, spot exposure, perpetual contracts, basis, funding rates, onchain yield, liquidity premia and market-neutral strategies."],
                      ["TradFi-linked products", "Equities, ETFs, bonds, commodities, interest rates, FX, public-market assets or synthetic exposure through broker API, custody account, swap, note or SPV structure."],
                      ["Thematic products", "AI power, energy, grids, healthcare, longevity, hard assets, urban growth, supply chains, defense, macro cycles and other real-world themes."],
                      ["Structured-risk products", "Volatility, target volatility, rebalancing, risk budget, cash buffer, leverage limit, downside protection or other rule-based risk structures."],
                      ["Professional issuer products", "Products proposed by qualified PMs, research teams, professional communities, asset managers, industry experts or partner institutions."],
                    ].map(([type, examples]) => (
                      <tr key={type}>
                        <td className="px-6 py-5 font-semibold text-black">{type}</td>
                        <td className="px-6 py-5 leading-[1.35]">{examples}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                3. Product Objectives
              </p>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[30%] px-6 py-4 font-semibold">Objective</th>
                      <th className="px-6 py-4 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Understandable", "Clear narrative, underlying asset or strategy description, target exposure and risk boundary."],
                      ["Valuable", "Defined NAV methodology, data sources, update frequency and exception-handling rules."],
                      ["Tradable", "Accessible through DEX, RFQ, wallet, exchange, aggregator or other distribution channel."],
                      ["Redeemable", "Eligible users, APs, MMs or institutions may create / redeem through primary market processes."],
                      ["Protected", "Risk-state logic, NAV staleness checks, premium / discount monitoring, redemption limits and suspension mechanisms."],
                      ["Disclosed", "Users can review terms, fees, risks, NAV, holdings, strategy logic, custody information and reports."],
                    ].map(([objective, description]) => (
                      <tr key={objective}>
                        <td className="px-6 py-5 font-semibold text-black">{objective}</td>
                        <td className="px-6 py-5 leading-[1.35]">{description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                4. Product Structure
              </p>
              <p className="mt-6 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                A typical product may include the following modules.
              </p>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[30%] px-6 py-4 font-semibold">Module</th>
                      <th className="px-6 py-4 font-semibold">Function</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Product Engine", "Defines name, ticker, objective, eligible users, fees, minimum units, risk limits, rebalance rules, subscription / redemption cycles and suspension conditions."],
                      ["Vault / Share Token", "Records product shares and subscription / redemption status. The token should not be read as an unconditional ownership claim, capital guarantee or fixed-income instrument unless expressly stated."],
                      ["NAV Engine", "Calculates Official NAV, iNAV and Risk NAV based on assets, cash, liabilities, fees, unsettled trades and discounts."],
                      ["Liquidity Layer", "Routes orders across DEX, RFQ, MM, AP, broker API, primary create / redeem or other execution paths."],
                      ["Legal Wrapper", "May use SPV / SPC / segregated portfolio or similar structures to separate product assets, user economic rights and operating-company assets."],
                      ["Disclosure Layer", "Publishes terms, fees, risks, NAV, holdings, custody information, rebalance records, exception events and resource files."],
                    ].map(([module, fn]) => (
                      <tr key={module}>
                        <td className="px-6 py-5 font-semibold text-black">{module}</td>
                        <td className="px-6 py-5 leading-[1.35]">{fn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                5. Access, Creation and Redemption
              </p>
              <div className="mt-7 space-y-4 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Users may access products through secondary market trading, RFQ routes or primary market create /
                  redeem processes, depending on user eligibility and product rules.
                </p>
                <p>
                  Secondary market purchase may occur through DEX, wallet, exchange, aggregator or other front ends.
                  Market price may differ from NAV.
                </p>
                <p>
                  RFQ routes may be used for medium-size orders, with quotes based on iNAV, execution cost, inventory
                  cost, underlying market condition and risk spread.
                </p>
                <p>
                  Primary creation or redemption may be available to large users, institutions or authorized
                  participants, subject to KYC, whitelist, market hours, liquidity and compliance limits.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                6. NAV and Premium / Discount
              </p>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[22%] px-6 py-4 font-semibold">NAV Type</th>
                      <th className="px-6 py-4 font-semibold">Use Case</th>
                      <th className="w-[28%] px-6 py-4 font-semibold">Feature</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Official NAV", "Formal settlement, reporting and primary creation / redemption.", "Highest accuracy; usually lower frequency."],
                      ["iNAV", "Secondary trading, RFQ pricing and premium / discount monitoring.", "More real-time; depends on data-source quality."],
                      ["Risk NAV", "Risk control, suspension logic, quote protection and emergency mode.", "More conservative; includes haircuts."],
                    ].map(([type, useCase, feature]) => (
                      <tr key={type}>
                        <td className="px-6 py-5 font-semibold text-black">{type}</td>
                        <td className="px-6 py-5 leading-[1.35]">{useCase}</td>
                        <td className="px-6 py-5 leading-[1.35]">{feature}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-6 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Alloco does not guarantee that the secondary market price of a product token will always equal NAV.
              </p>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                7. Fees and Costs
              </p>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[30%] px-6 py-4 font-semibold">Fee Type</th>
                      <th className="px-6 py-4 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Product management fee", "May be charged based on product net assets or another stated method to cover management, infrastructure, issuance, reporting and operations."],
                      ["Creation / redemption fee", "May be charged when product shares are created or redeemed in the primary market."],
                      ["Execution cost", "Trading fees, slippage, broker fees, gas, exchange fees and hedging or rebalancing costs."],
                      ["Market-making and routing cost", "Costs or spreads related to RFQ, MM, AP, solver, order routing or liquidity aggregation."],
                      ["Custody and administration cost", "Custody, fund administration, audit, legal, data source, oracle, NAV calculation and reporting costs."],
                    ].map(([fee, description]) => (
                      <tr key={fee}>
                        <td className="px-6 py-5 font-semibold text-black">{fee}</td>
                        <td className="px-6 py-5 leading-[1.35]">{description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                8. Liquidity Arrangements
              </p>
              <div className="product-liquidity-arrangements-scroll mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="product-liquidity-arrangements-table w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[25%] px-6 py-4 font-semibold">Order Size</th>
                      <th className="w-[28%] px-6 py-4 font-semibold">Recommended Route</th>
                      <th className="px-6 py-4 font-semibold">User Protection</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Small orders", "DEX / instant swap", "Fast execution with visible slippage and premium / discount."],
                      ["Medium orders", "RFQ / MM quote", "Multiple quotes may reduce slippage."],
                      ["Large orders", "Primary create / redeem", "NAV or execution-adjusted NAV may reduce AMM market impact."],
                    ].map(([size, route, protection]) => (
                      <tr key={size}>
                        <td className="px-6 py-5 font-semibold text-black">{size}</td>
                        <td className="px-6 py-5 leading-[1.35]">{route}</td>
                        <td className="px-6 py-5 leading-[1.35]">{protection}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pb-8 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                9. Suspension, Termination and Disclaimer
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Products may be suspended, restricted, terminated or wound down if underlying assets cannot be
                  valued, trading venues fail, liquidity becomes severely insufficient, counterparties default,
                  regulatory requirements change, product size becomes uneconomic, risk committees or issuers determine
                  a need for action, or technical events require user protection.
                </p>
                <p>
                  This document does not constitute an offer, recommendation or guarantee. Alloco does not guarantee
                  product performance, returns, liquidity, NAV accuracy, uninterrupted trading, tax results or any
                  specific investment outcome.
                </p>
              </div>
            </section>
      </DocumentModal>

      <DocumentModal
        id={riskDisclosures.documentId}
        title={riskDisclosures.title}
        description={riskDisclosures.documentDescription}
      >
            <section>
              <div className="rounded-[22px] border border-[#dce8d2] bg-[#f2fbe9] px-[clamp(24px,3vw,42px)] py-[clamp(20px,2.4vw,34px)] text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Alloco products involve multiple risks. Users may lose part or all of their capital. Historical
                returns, backtests, simulations, target returns, expected returns, strategy descriptions or market
                narratives do not indicate future results.
              </div>
              <p className="mt-7 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Users should not treat any Alloco product as a deposit, principal-protected product, fixed-income
                product, risk-free arbitrage product or stable-return product.
              </p>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                1. Market and Strategy Risk
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Product value may change due to movements in underlying assets, crypto markets, equities, interest
                  rates, commodities, FX, macroeconomic conditions, geopolitics, regulation, technology cycles and risk
                  appetite.
                </p>
                <p>
                  Some products may depend on funding capture, basis carry, market-neutral exposure, spot-perp
                  arbitrage, TradFi-DeFi arbitrage, thematic baskets, AI infrastructure, inflation hedge, short
                  volatility, rebalance strategies or relative value strategies. These strategies can fail if market
                  structure changes, correlations break, liquidity disappears, hedges fail or execution costs rise.
                </p>
                <ul className="list-disc space-y-3 pl-6">
                  <li>Funding rates may reverse or basis spreads may widen.</li>
                  <li>Hedging instruments may fail or become unavailable.</li>
                  <li>Liquidity may disappear during stress events.</li>
                  <li>Model assumptions or correlations may break.</li>
                  <li>Execution costs may erode strategy returns.</li>
                </ul>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                2. NAV, Premium / Discount and Liquidity Risk
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  NAV is an important valuation reference, but it is not a guaranteed trading price. NAV may be
                  distorted by delayed data, incorrect price sources, stale prices, market-hour mismatch, insufficient
                  underlying liquidity, corporate-action delays, unsettled trades, fee errors, oracle failure or delayed
                  onchain updates.
                </p>
                <p>
                  Product tokens may trade above or below NAV. Even if a create / redeem mechanism exists, the market
                  price is not guaranteed to remain close to NAV.
                </p>
                <p>
                  Users may be unable to buy, sell or redeem at the expected price or speed because of low DEX depth,
                  AMM slippage, missing RFQ quotes, insufficient MM inventory, AP suspension, broker execution limits,
                  underlying market closure, large order impact, small AUM, low trading volume or stress-market
                  liquidity loss.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                3. Redemption Risk
              </p>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[32%] px-6 py-4 font-semibold">Risk Scenario</th>
                      <th className="px-6 py-4 font-semibold">Possible Impact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Extended redemption cycle", "Users may not receive assets within the expected time frame."],
                      ["Execution-adjusted NAV", "Redeemed value may be lower than the reference value at request submission."],
                      ["Insufficient cash buffer", "Large redemptions may be queued or settled in batches."],
                      ["Emergency Mode", "The system may suspend large creation, redemption or certain trading routes."],
                    ].map(([scenario, impact]) => (
                      <tr key={scenario}>
                        <td className="px-6 py-5 font-semibold text-black">{scenario}</td>
                        <td className="px-6 py-5 leading-[1.35]">{impact}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-6 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Redemption may use T+1, T+N, weekly settlement or strategy-specific epochs. It may be affected by
                market closure, counterparty settlement delays, execution costs, risk-state pauses, fees and regulatory
                constraints.
              </p>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                4. Crypto and TradFi-Linked Product Risk
              </p>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[32%] px-6 py-4 font-semibold">Area</th>
                      <th className="px-6 py-4 font-semibold">Examples</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Crypto-related risks", "High volatility, exchange bankruptcy or freeze, withdrawal limits, stablecoin depeg, smart contract exploits, bridge risk, oracle manipulation, liquidation risk, MEV, gas spikes, governance attack, hacking, private-key risk and widening CEX / DeFi spreads."],
                      ["TradFi-linked risks", "Market-hour limits, pre-market or after-hours illiquidity, weekend or holiday stale pricing, broker API failure, custody-account restrictions, corporate actions, trading halts, exchange circuit breakers, settlement mismatch, cross-border capital limits, tax and withholding issues, regulatory limits and synthetic exposure counterparty risk."],
                    ].map(([area, examples]) => (
                      <tr key={area}>
                        <td className="px-6 py-5 font-semibold text-black">{area}</td>
                        <td className="px-6 py-5 leading-[1.35]">{examples}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                5. Counterparty, Custody and Technology Risk
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Products may rely on issuers, custodians, brokers, prime brokers, exchanges, APs, MMs, solvers, RFQ
                  providers, oracle providers, stablecoin issuers, administrators, auditors, legal advisers and other
                  service providers. Failure, default, bankruptcy, operational error or regulatory restriction affecting
                  any party may impact product value, creation / redemption, liquidity or user rights.
                </p>
                <p>
                  Custody risks include private-key leakage, multisig error, custodian bankruptcy, account freeze, asset
                  commingling, record error, redemption-priority dispute, unclear legal title, asset recovery difficulty
                  and cross-border enforcement limits.
                </p>
                <p>
                  Technical risks include smart contract vulnerabilities, front-end errors, API failure, oracle update
                  failure, database errors, chain congestion, gas price anomalies, failed transactions, upgrade errors,
                  permission misconfiguration, hacking, DDoS and third-party service interruption.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                6. Execution, Legal, Tax and Information Risk
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Order execution may suffer slippage, partial fill, failure, delay, wrong routing, expired RFQ quote,
                  market-maker withdrawal, broker rejection, onchain transaction failure, front-running or state
                  mismatch between offchain and onchain systems.
                </p>
                <p>
                  Products may be affected by securities, commodities, fund, derivatives, stablecoin, AML, sanctions,
                  tax, cross-border offering, suitability, data-protection and consumer-protection rules. Regulatory
                  changes may restrict, suspend, delist, liquidate or limit access to products.
                </p>
                <p>
                  Disclosures may be delayed, incorrect, incomplete, inconsistent across sources, affected by
                  translation differences or not comparable across historical periods.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                7. Model, Concentration and User Responsibility
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Products may rely on models, parameters, rules or algorithms. Risks include overfitting, distorted
                  backtests, parameter failure, uncovered extreme events, broken correlations, incorrect liquidity
                  assumptions, market-structure changes and insufficient data samples.
                </p>
                <p>
                  Some products may be concentrated in a small number of assets, industries, countries, themes or
                  strategies. Concentration may amplify returns but also amplify losses.
                </p>
                <p>
                  Users are responsible for understanding products, reading documents, judging risks, confirming
                  eligibility, managing wallets and private keys, complying with laws, handling taxes, evaluating
                  trading prices and bearing investment outcomes.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pb-8 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                8. No Guaranteed Return
              </p>
              <p className="mt-7 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Product names containing terms such as “Stable,” “Yield,” “Hedge,” “Arbitrage,” “Income,”
                “Protection” or similar terms do not imply principal protection, guaranteed yield, no risk or fixed
                return. Neutral strategies may lose money, arbitrage strategies may fail, inflation-hedge products may
                not offset inflation, and hedging products may fail to hedge.
              </p>
            </section>
      </DocumentModal>

      <DocumentModal
        id={navMethodology.documentId}
        title={navMethodology.title}
        description={navMethodology.documentDescription}
      >
            <section>
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                Important Notice
              </p>
              <div className="mt-7 rounded-[22px] border border-[#dce8d2] bg-[#f2fbe9] px-[clamp(24px,3vw,42px)] py-[clamp(20px,2.4vw,34px)] text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                This document is a public disclosure draft explaining valuation and risk control arrangements. It is
                not investment advice, legal advice, tax advice or a return commitment. Formal launch materials should
                be reviewed by legal, tax, fund administration, custody, data-compliance and product advisers.
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                1. Purpose and Scope
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  This methodology explains the NAV calculation framework for ETP / ETF-style products on the Alloco
                  platform. NAV is a core reference for issuance, redemption, secondary market anchoring, RFQ pricing,
                  risk control, disclosure reporting and exception handling.
                </p>
                <p>
                  The methodology may apply to crypto-native products, TradFi-linked products, thematic baskets,
                  quantitative strategy products, RWA exposures and other structured products. Each product may define
                  specific parameters based on underlying assets, market hours, custody structure, data availability and
                  legal requirements.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                2. Three-Layer NAV System
              </p>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[18%] px-6 py-4 font-semibold">NAV Type</th>
                      <th className="px-6 py-4 font-semibold">Main Use</th>
                      <th className="w-[24%] px-6 py-4 font-semibold">Update Frequency</th>
                      <th className="w-[28%] px-6 py-4 font-semibold">Core Feature</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Official NAV", "Formal settlement, primary create / redeem, daily report, audit and investor reporting.", "Usually daily or after the product settlement cycle.", "Highest accuracy; based on full holdings, cash, fees, liabilities and corporate-action checks."],
                      ["iNAV", "Secondary market price anchoring, RFQ quote reference and premium / discount monitoring.", "May update every 15-60 seconds during active markets.", "More real-time; depends on data feeds, order books, TWAP, position snapshots and cash estimates."],
                      ["Risk NAV", "Risk control, suspension, quote protection, redemption limits and emergency mode.", "Real-time or event-driven.", "More conservative; includes stale price, liquidity, custody, counterparty and closed-market haircuts."],
                    ].map(([type, mainUse, frequency, feature]) => (
                      <tr key={type}>
                        <td className="px-6 py-5 font-semibold text-black">{type}</td>
                        <td className="px-6 py-5 leading-[1.35]">{mainUse}</td>
                        <td className="px-6 py-5 leading-[1.35]">{frequency}</td>
                        <td className="px-6 py-5 leading-[1.35]">{feature}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                3. Core Calculation Formula
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>Total NAV is generally calculated as:</p>
                <div className="rounded-[16px] border border-[#dce8d2] bg-[#f2fbe9] px-6 py-4 font-medium text-black/82">
                  Total NAV = asset market value + cash + receivables - liabilities - accrued fees - cost reserves - risk discounts
                </div>
                <p>NAV per Token is generally calculated as:</p>
                <div className="rounded-[16px] border border-[#dce8d2] bg-[#f2fbe9] px-6 py-4 font-medium text-black/82">
                  NAV per Token = Total NAV / Total Token Supply
                </div>
                <p>
                  Asset value may include spot assets, equities, ETFs, derivatives, perpetual-contract margin, swap
                  exposure, stablecoins, treasury bills or cash. Liabilities may include pending redemptions, accrued
                  fees, trading costs, financing costs, taxes, custody expenses, audit fees or other product-level
                  obligations.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                4. Data Inputs and Price Sources
              </p>
              <div className="product-data-inputs-scroll mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="product-data-inputs-table w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[22%] px-6 py-4 font-semibold">Data Type</th>
                      <th className="px-6 py-4 font-semibold">Examples</th>
                      <th className="w-[33%] px-6 py-4 font-semibold">Recommended Validation</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Price data", "Primary feed, secondary feed, TWAP, broker quote.", "Multi-source deviation checks; if thresholds are exceeded, enter Degraded state."],
                      ["Position data", "Onchain balance, CEX position, broker statement.", "Compare with previous snapshot; abnormal changes require manual or multisig confirmation."],
                      ["Cash and payables", "USDC, USD, pending trades, fees.", "Onchain balance checks and reconciliation with bank / custodian / administrator reports."],
                      ["Corporate actions / events", "Dividends, splits, halts, mergers, liquidations.", "Match event calendars; restrict real-time create / redeem if processing is incomplete."],
                      ["Risk parameters", "Haircut, status, confidence.", "Generated by rules engine; material changes should be recorded with approval logs."],
                    ].map(([type, examples, validation]) => (
                      <tr key={type}>
                        <td className="px-6 py-5 font-semibold text-black">{type}</td>
                        <td className="px-6 py-5 leading-[1.35]">{examples}</td>
                        <td className="px-6 py-5 leading-[1.35]">{validation}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                5. Official NAV and iNAV Process
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Official NAV is used for formal settlement and reporting. The process may include locking the
                  valuation time, collecting prices / positions / cash / fees / liabilities / corporate actions,
                  reconciling onchain supply and custody records, calculating assets and liabilities, applying
                  adjustments, generating a NAV report, and publishing summary fields or report hash to the product
                  page or onchain records.
                </p>
                <p>
                  iNAV is an intraday or active-market reference used for secondary market anchoring and RFQ quotes. It
                  prioritizes tradability, explainability and timely updates smaller than audit-level completeness. It
                  may use bid / ask mid, 60-second TWAP, multi-exchange median price, broker quote or other reliable
                  sources.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                6. Risk NAV and Haircut Model
              </p>
              <div className="product-wide-table-scroll mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="product-wide-table w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[30%] px-6 py-4 font-semibold">Haircut Type</th>
                      <th className="px-6 py-4 font-semibold">Trigger Condition</th>
                      <th className="w-[24%] px-6 py-4 font-semibold">Example Range</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Liquidity Haircut", "Order book thin, AMM depth declines or underlying liquidity deteriorates.", "0-100 bps or higher."],
                      ["Stale Price Haircut", "Price update exceeds defined freshness threshold.", "10-100 bps."],
                      ["Closed-Market Haircut", "Underlying market is closed, on holiday or not executable.", "Product-specific."],
                      ["Counterparty Haircut", "Custodian, broker, CEX or swap counterparty risk rises.", "10-100 bps."],
                      ["Event Haircut", "Halt, major announcement, corporate action, onchain attack or stablecoin depeg.", "Case-by-case."],
                      ["FX / Settlement Haircut", "Cross-currency, cross-market or cross-time-zone settlement uncertainty.", "10-100 bps."],
                    ].map(([type, trigger, range]) => (
                      <tr key={type}>
                        <td className="px-6 py-5 font-semibold text-black">{type}</td>
                        <td className="px-6 py-5 leading-[1.35]">{trigger}</td>
                        <td className="px-6 py-5 leading-[1.35]">{range}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="mt-6 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Risk NAV may be lower than iNAV or Official NAV. Its purpose is to protect users, the product asset
                pool and system stability during uncertain states.
              </p>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                7. NAV State Machine
              </p>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[18%] px-6 py-4 font-semibold">State</th>
                      <th className="px-6 py-4 font-semibold">Meaning</th>
                      <th className="w-[25%] px-6 py-4 font-semibold">Allowed Actions</th>
                      <th className="w-[25%] px-6 py-4 font-semibold">Restrictions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Fresh", "Data is current, price sources normal and holdings reconciled.", "Normal trading, RFQ, create / redeem.", "Regular limits and fees."],
                      ["Stale", "NAV or key price update is delayed.", "Small trades and limited RFQ.", "Restrict large create / redeem and widen spread."],
                      ["Frozen", "Underlying market is closed or halted. Official NAV is used.", "Small trades or view-only, depending on product.", "Suspend large instant create / redeem."],
                      ["Degraded", "Data-source conflict, lower-liquidity or abnormal price condition.", "Limited trading and limited redemption.", "Increase haircut and suspend high-risk paths."],
                      ["Emergency", "Oracle failure, custody event, extreme deviation or major security event.", "Usually view-only or redeem-only.", "Suspend secondary trading, RFQ and creation."],
                    ].map(([state, meaning, actions, restrictions]) => (
                      <tr key={state}>
                        <td className="px-6 py-5 font-semibold text-black">{state}</td>
                        <td className="px-6 py-5 leading-[1.35]">{meaning}</td>
                        <td className="px-6 py-5 leading-[1.35]">{actions}</td>
                        <td className="px-6 py-5 leading-[1.35]">{restrictions}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                8. Pricing Use Across Flows
              </p>
              <div className="product-wide-table-scroll mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="product-wide-table w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[25%] px-6 py-4 font-semibold">Scenario</th>
                      <th className="w-[30%] px-6 py-4 font-semibold">Recommended Pricing Reference</th>
                      <th className="px-6 py-4 font-semibold">Protection Logic</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Small secondary buy / sell", "DEX price versus iNAV.", "Display premium / discount and slippage."],
                      ["Medium RFQ buy", "iNAV + spread + execution cost.", "Multiple quotes and best execution priority."],
                      ["Medium RFQ sell", "iNAV - spread - execution cost.", "Quote based on inventory, market state and risk fees."],
                      ["Large create", "Official NAV or execution-adjusted NAV.", "Settle after underlying execution to avoid dilution of existing users."],
                      ["Large redeem", "Official NAV after execution cost.", "T+1 / T+N or batch settlement to avoid run dynamics and stale NAV arbitrage."],
                      ["Exception state", "Risk NAV or suspension.", "Protect asset pool and long-term holders."],
                    ].map(([scenario, reference, logic]) => (
                      <tr key={scenario}>
                        <td className="px-6 py-5 font-semibold text-black">{scenario}</td>
                        <td className="px-6 py-5 leading-[1.35]">{reference}</td>
                        <td className="px-6 py-5 leading-[1.35]">{logic}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pb-8 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                9. Reporting, Governance and Limitations
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Important NAV updates should generate traceable reports containing product name, ticker, valuation
                  time, calculation version, Total NAV, NAV per Token, supply, cash, liabilities, fees, haircuts,
                  holdings or summary exposure, data-source quality, NAV state, confidence, create / redeem
                  availability, reportHash, signer and approval records.
                </p>
                <p>
                  Critical permissions may include NAV Publisher, Risk Admin, Data Admin and Product Committee roles.
                  NAV methodology cannot eliminate market, liquidity, counterparty, data, technology or regulatory
                  risk. NAV may be delayed, estimated, adjusted or wrong.
                </p>
              </div>
            </section>
      </DocumentModal>

      <DocumentModal
        id={custodyOverview.documentId}
        title={custodyOverview.title}
        description={custodyOverview.documentDescription}
      >
            <section>
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                Important Notice
              </p>
              <div className="mt-7 rounded-[22px] border border-[#dce8d2] bg-[#f2fbe9] px-[clamp(24px,3vw,42px)] py-[clamp(20px,2.4vw,34px)] text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                This document explains possible custody, segregation, recordkeeping and operational-control
                arrangements. It is not legal advice, a custody guarantee, a capital guarantee or a credit guarantee
                for any third-party service provider.
              </div>
              <p className="mt-7 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Specific asset rights, redemption rights, liquidation priority and user eligibility depend on the
                relevant product documents, issuance documents, service agreements and applicable law.
              </p>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                1. Purpose and Core Principle
              </p>
              <p className="mt-7 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                The purpose of this document is to help users, issuers, partners and reviewers understand how product
                assets may be held, how they may be separated from operating-company assets, how they correspond to
                product shares, and how user interests may be protected during exceptions.
              </p>
              <div className="mt-7 rounded-[22px] border border-[#dce8d2] bg-[#f2fbe9] px-[clamp(24px,3vw,42px)] py-[clamp(20px,2.4vw,34px)] text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Core principle: product assets should be recorded separately from operating-company assets, other
                product assets and service-provider proprietary assets wherever possible. Users should rely on legal
                structure, custody records, NAV reports and reconciliation processes, not only on platform statements.
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                2. Custody Structure Overview
              </p>
              <div className="product-wide-table-scroll mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="product-wide-table w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[28%] px-6 py-4 font-semibold">Asset / Exposure Type</th>
                      <th className="px-6 py-4 font-semibold">Possible Holding Method</th>
                      <th className="w-[31%] px-6 py-4 font-semibold">Main Records</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Onchain assets", "Smart contract vault, multisig wallet or compliant custody wallet.", "Onchain balance, transaction hash and vault records."],
                      ["Stablecoins / cash", "Vault, custody account, bank account or issuer account.", "Onchain balance, bank / custodian report and cash ledger."],
                      ["Equities / ETFs / traditional assets", "Brokerage account, custodian, SPV / SPC asset pool.", "Broker statement, custody statement and asset-pool ledger."],
                      ["Derivatives / perpetuals / swaps", "Exchange account, prime broker or swap counterparty.", "Position report, margin record and PnL report."],
                      ["RWA / other structured assets", "SPV, fund, trust or other legal vehicle.", "Legal register, asset list and manager report."],
                    ].map(([type, method, records]) => (
                      <tr key={type}>
                        <td className="px-6 py-5 font-semibold text-black">{type}</td>
                        <td className="px-6 py-5 leading-[1.35]">{method}</td>
                        <td className="px-6 py-5 leading-[1.35]">{records}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                3. SPV / SPC / Asset Pool Structure
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Alloco-related products may be supported by SPVs, SPCs, segregated portfolios, fund entities or
                  other applicable legal vehicles. The purpose is to separate a specific product’s underlying assets,
                  cash, receivables, payables and rights / obligations from the Alloco operating company and other
                  products.
                </p>
                <ul className="list-disc space-y-3 pl-6">
                  <li>The operating company may provide technology, front end, protocol, data, product operation or service support.</li>
                  <li>The SPV / SPC or asset pool may hold or arrange to hold underlying assets, cash and related rights.</li>
                  <li>Custodians, brokers, administrators, managers or other service providers may provide custody, execution, valuation and reporting support.</li>
                  <li>The product token acts as an operational record and transfer rail. Its legal nature depends on product documents and user eligibility.</li>
                </ul>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                4. Asset Types and Holding Methods
              </p>
              <p className="mt-7 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                Products may use direct holdings, indirect holdings, margin holdings, cash buffers and risk reserves
                depending on the underlying asset and product design.
              </p>
              <div className="mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[30%] px-6 py-4 font-semibold">Holding Method</th>
                      <th className="px-6 py-4 font-semibold">Description</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Direct holding", "The asset pool directly holds stablecoins, tokens, equities, ETFs or cash."],
                      ["Indirect holding", "The asset pool obtains economic exposure through a fund, SPV, note, swap, synthetic tool or custody arrangement."],
                      ["Margin holding", "Strategy products may maintain margin and hedge positions at an exchange, broker or prime broker."],
                      ["Cash buffer", "A product may retain cash or short-term liquidity assets for fees, redemptions, slippage and exception states."],
                      ["Risk reserve", "Certain products may maintain cost reserves or risk reserves for trading costs, closed-market risk, counterparty risk or redemption processing."],
                    ].map(([method, description]) => (
                      <tr key={method}>
                        <td className="px-6 py-5 font-semibold text-black">{method}</td>
                        <td className="px-6 py-5 leading-[1.35]">{description}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                5. Onchain and Offchain Custody
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p className="font-semibold text-black">Onchain assets</p>
                <p>
                  Onchain assets may be held through vault contracts, multisig wallets, MPC custody wallets, compliant
                  wallets or smart contract structures. Controls should address transparency, permissions, upgrade
                  safety and asset security.
                </p>
                <ul className="list-disc space-y-3 pl-6">
                  <li>Vault contracts should limit mint / burn, asset transfer, fee collection and emergency pause permissions.</li>
                  <li>Multisig or MPC wallets should use signing thresholds, operation logs, address whitelists and amount limits.</li>
                  <li>Major upgrades should use timelock, multisig approval or guardian mechanisms.</li>
                  <li>Onchain balances should be reconciled with NAV reports, product supply and user share records.</li>
                </ul>
                <p className="pt-3 font-semibold text-black">Offchain assets</p>
                <p>
                  Equities, ETFs, cash, treasury bills, broker positions, swap exposure or other traditional assets may
                  be recorded and managed through custodians, brokers, administrators or SPV / SPC asset pools.
                </p>
                <p>
                  When underlying assets trade only during specific market hours, onchain products may still show or
                  offer limited interaction, but execution, NAV updates and large create / redeem flows should respect
                  market hours, stale-price risk and risk-control rules.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                6. Segregation and Ledger Records
              </p>
              <div className="product-wide-table-scroll mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="product-wide-table w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[25%] px-6 py-4 font-semibold">Record Category</th>
                      <th className="px-6 py-4 font-semibold">Content</th>
                      <th className="w-[33%] px-6 py-4 font-semibold">Purpose</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Asset records", "Underlying assets, cash, stablecoins, margin and receivables.", "Calculate NAV and verify the asset pool."],
                      ["Liability records", "Payable redemptions, fees, transaction costs, taxes and management fees.", "Avoid overstating net assets."],
                      ["Share records", "Token supply, user shares, whitelist and locked shares.", "Subscription, redemption, transfer and user-rights recordkeeping."],
                      ["Transaction records", "Subscriptions, redemptions, trades, rebalances, RFQ and broker execution.", "Audit trail and exception replay."],
                      ["Risk records", "NAV state, haircut, exception event and suspension record.", "Risk control and user disclosure."],
                    ].map(([category, content, purpose]) => (
                      <tr key={category}>
                        <td className="px-6 py-5 font-semibold text-black">{category}</td>
                        <td className="px-6 py-5 leading-[1.35]">{content}</td>
                        <td className="px-6 py-5 leading-[1.35]">{purpose}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                7. Subscription, Redemption and Reconciliation
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Custody arrangements should cover the complete asset flow for subscriptions and redemptions,
                  including receipt of USDC / cash or other subscription assets, execution of underlying assets or
                  strategies, NAV calculation after execution and fees, minting or recording product shares, locking or
                  burning tokens during redemption, preparing settlement assets and updating product ledgers.
                </p>
                <p>
                  Alloco should maintain layered reconciliation such as onchain supply versus vault records, vault
                  balance versus blockchain data, broker holdings versus internal ledger, custodian report versus NAV
                  report, cash balance versus pending subscriptions / redemptions, strategy positions versus CEX /
                  broker / perp account statements, fees versus product rules and reportHash versus original NAV
                  report.
                </p>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                8. Permissions and Operational Controls
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Custody and operating permissions should follow least-privilege principles. Material operations
                  should require approval, logs and review.
                </p>
                <ul className="list-disc space-y-3 pl-6">
                  <li>Multisig or MPC controls for large asset transfers, contract upgrades and emergency pauses.</li>
                  <li>Role separation across product operation, NAV publication, risk control, asset transfer and compliance approval.</li>
                  <li>Single-transaction, daily, product-level and address-level limits.</li>
                  <li>Whitelist controls for custody accounts, brokers, APs, MMs and critical contracts.</li>
                  <li>Alerts for abnormal transfers, NAV deviation, redemption spikes and price-source outages.</li>
                  <li>Audit logs recording operator, time, reason, approver, transaction hash and report link.</li>
                </ul>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                9. Third-Party Service Providers
              </p>
              <div className="product-wide-table-scroll mt-8 overflow-hidden rounded-[18px] border border-black/20">
                <table className="product-wide-table w-full border-collapse text-left text-[clamp(14px,0.95vw,18px)] text-black/78">
                  <thead className="bg-[#F3F4F2] text-[0.8vw] uppercase tracking-[0.1em] text-black/50">
                    <tr>
                      <th className="w-[28%] px-6 py-4 font-semibold">Service Provider</th>
                      <th className="px-6 py-4 font-semibold">Possible Responsibilities</th>
                      <th className="w-[32%] px-6 py-4 font-semibold">Main Risks</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10 border-t border-black/20 bg-white/60">
                    {[
                      ["Custodian", "Hold securities, cash, stablecoins or other assets.", "Bankruptcy, freeze, operational error or legal dispute."],
                      ["Broker / PB", "Execute equities, ETFs, derivatives or financing trades.", "Order rejection, delay, margin change or settlement failure."],
                      ["Exchange / CEX", "Execute crypto trades, perpetual contracts or funding-rate strategies.", "Withdrawal limits, bankruptcy, hacking or liquidation risk."],
                      ["Market maker / AP", "Quote, hold inventory, create / redeem and repair premium / discount.", "Insufficient inventory, quote withdrawal or performance failure."],
                      ["Oracle / data source", "Provide prices, market state and NAV inputs.", "Delay, error, manipulation or outage."],
                      ["Administrator / manager", "Support reporting, registration, reconciliation and wind-down.", "Operational error, delay or file inconsistency."],
                    ].map(([provider, responsibilities, risks]) => (
                      <tr key={provider}>
                        <td className="px-6 py-5 font-semibold text-black">{provider}</td>
                        <td className="px-6 py-5 leading-[1.35]">{responsibilities}</td>
                        <td className="px-6 py-5 leading-[1.35]">{risks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="mt-12 border-t border-black/10 pb-8 pt-10">
              <p className="text-[1vw] font-semibold uppercase tracking-[0.1em] text-black/50">
                10. Reporting, Exceptions and Wind-Down
              </p>
              <div className="mt-7 space-y-5 text-[1.3vw] leading-[1.55] tracking-[-0.035em] text-black/78">
                <p>
                  Custody-related disclosure may include product asset-pool structure, main custody or brokerage
                  arrangements, asset-segregation principles, vault or contract addresses, recent NAV reports and
                  reportHash, holding range or summary exposure, cash buffer, pending redemptions, fees and exception /
                  suspension / wind-down notices.
                </p>
                <p>
                  Products should predefine exception and wind-down paths for custodian, broker, exchange or stablecoin
                  events; inability to value or trade underlying assets; regulatory restrictions; uneconomic product
                  size; smart contract, key or infrastructure incidents; and redemption pressure.
                </p>
                <p>
                  Wind-down may include suspending new creation, stopping secondary routing, selling or settling
                  underlying assets, deducting fees and liabilities, distributing remaining assets to eligible holders
                  and publishing final reports.
                </p>
              </div>
            </section>
      </DocumentModal>
    </section>
  );
}
