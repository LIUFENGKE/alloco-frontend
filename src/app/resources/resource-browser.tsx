"use client";

import { ArrowRight, Search } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useState } from "react";

const launcherGuides = [
  {
    type: "Guide",
    time: "6 min read",
    title: "How to create an ETP concept",
    description:
      "Start with the market story, define the target exposure, add risk boundaries, and translate the idea into a product page.",
    action: "Open guide",
  },
  {
    type: "Guide",
    time: "5 min read",
    title: "From basket to rules",
    description:
      "A simple framework for turning assets, weights, rebalancing rules, and constraints into a product structure users can understand.",
    action: "Open guide",
  },
  {
    type: "Workflow",
    time: "4 min read",
    title: "Preparing a launch page",
    description:
      "What a product page needs before launch: short thesis, exposure logic, risk notes, data modules, and distribution ready copy.",
    action: "Open guide",
  },
  {
    type: "Checklist",
    time: "4 min read",
    title: "Market readiness checklist",
    description:
      "A lightweight review path for product clarity, risk disclosure, operational feasibility, and community facing communication.",
    action: "Open checklist",
  },
];

const tradeGuides = [
  {
    type: "Mechanism",
    time: "Subscription flow",
    title: "How subscription creates ETP tokens",
    description:
      "A user deposits USDC into the smart contract. The backend routes execution through the broker, then the contract mints ETP tokens after the trade is confirmed.",
    action: "Open mechanism",
  },
  {
    type: "Mechanism",
    time: "6 min read",
    title: "How NAV anchoring works",
    description:
      "Creation, redemption, and arbitrage logic help keep product prices close to underlying value when market structure is designed correctly.",
    action: "Open guide",
  },
  {
    type: "Guide",
    time: "",
    title: "Risk before trading",
    description:
      "Every product carries different market, liquidity, execution, counterparty, and mechanism risks. The goal is to show them clearly.",
    action: "Open risk note",
  },
  {
    type: "Guide",
    time: "5 min read",
    title: "Using products in a portfolio",
    description:
      "How users may think about themes, hedges, yield exposure, and position sizing when combining multiple onchain products.",
    action: "Open guide",
  },
];

const legalDocuments = [
  {
    number: "01",
    tags: ["Framework", "PDF", "Long form"],
    title: "Legal Architecture Framework",
    description:
      "Overview of the Alloco Limited structured note architecture, issuer perimeter, bankruptcy remoteness, custody arrangement, governing law and holder protection model.",
    file: "/pdf/01_Alloco_Limited_Legal_Architecture_Framework.pdf",
  },
  {
    number: "02",
    tags: ["Terms", "PDF", "Token"],
    title: "Token Terms",
    description:
      "Terms governing tokenized structured notes, eligible holders, economic exposure, payment mechanics, redemption procedures, transfer restrictions and operational controls.",
    file: "/pdf/02_Alloco_Limited_Token_Terms.pdf",
  },
  {
    number: "03",
    tags: ["Security", "PDF", "Agency"],
    title: "Security Agency Agreement",
    description:
      "Agreement framework for a security agent acting for tokenholders in respect of secured collateral, enforcement mechanics, priority of claims and recovery waterfall.",
    file: "/pdf/03_Alloco_Limited_Security_Agency_Agreement.pdf",
  },
  {
    number: "04",
    tags: ["Disclosure", "PDF", "Risk"],
    title: "Pricing Supplement and Risk Disclosures",
    description:
      "Template for product-level pricing supplements, underlying reference assets, risk factors, liquidity controls, custody routes, valuation methods and code-related disclosures.",
    file: "/pdf/04_Alloco_Limited_Pricing_Supplement_and_Risk_Disclosures.pdf",
  },
  {
    number: "05",
    tags: ["Rights", "PDF", "Holders"],
    title: "Tokenholder Rights Statement",
    description:
      "Plain-English holder rights statement explaining economic exposure, redemption rights, absence of direct ownership, no shareholder voting rights and secured claim protections.",
    file: "/pdf/05_Alloco_Limited_Tokenholder_Rights_Statement.pdf",
  },
  {
    number: "06",
    tags: ["Notice", "PDF", "Website"],
    title: "Website Legal Notice and Disclaimers",
    description:
      "Website-level legal notice covering no-offer language, restricted jurisdictions, risk acknowledgements, information limitations and user responsibility.",
    file: "/pdf/06_Alloco_Limited_Website_Legal_Notice_and_Disclaimers.pdf",
  },
];

const storyCopy = [
  "The internet changed how information moves.",
  "It changed how people communicate, build communities, and make payments.",
  "But capital markets never truly became internet native.",
  "Financial products are still locked inside brokerage accounts, geographic borders, legacy infrastructure, and closed distribution networks. For decades, the power to create and distribute investable products has remained concentrated in the hands of a few large financial institutions.",
  "Alloco was built to change that.",
  "We are redefining how ETPs and financial assets can exist, move, and be issued in a digital, global, and internet-native world.",
  "ETPs became one of the most important inventions in modern finance because they made investing simple. They turned complex baskets, themes, and strategies into products that people could actually understand and access. Alloco brings that same product logic onchain, where assets become programmable, composable, globally reachable, and available 24/7.",
  "This is not just tokenization.",
  "Tokenization turns assets into digital units.",
  "Alloco turns assets into financial products.",
  "A real product needs more than a token. It needs structure, rules, NAV, custody, liquidity, redemption, compliance, and distribution. That is why Alloco is building the Onchain ETP OS: a product layer that helps institutions, platforms, and asset issuers create and distribute financial products as easily as internet companies launch applications.",
  "The creator captures the insight.",
  "Alloco engineers the reality."
];
const storyBenefits = [
  "For investors: Simpler access to global assets, without gatekeepers or borders.",
  "For issuers: A faster, seamless path from idea to product.",
  "For institutions: A cleaner, transparent wrapper for custody, compliance, and distribution.",
  "For markets: The long-awaited migration from closed financial systems to open, digital networks.",
];

const insight = {
  title: "Is interest rate pricing in crypto fair and efficient?",
  description:
    "A practical framework for reading DeFi and CeFi lending rates, from market discovered pricing to negotiated pricing and hybrid models.",
};

const topics = [
  { id: "story", label: "Our Story", count: 1 },
  { id: "insights", label: "Our Insights", count: 1 },
  { id: "launcher", label: "Launcher", count: launcherGuides.length },
  { id: "trade", label: "Trade", count: tradeGuides.length },
  { id: "legal", label: "Legal and Compliance", count: legalDocuments.length },
] as const;

type Guide = (typeof launcherGuides)[number];

function includesQuery(query: string, ...values: Array<string | string[]>) {
  if (!query) return true;
  return values.flat().join(" ").toLowerCase().includes(query);
}

function Badge({ children }: { children: React.ReactNode }) {
  return (
    <span className="rounded-full border border-[#e4e6e2] md:px-[1vw] md:py-[0.4vw] px-[6vw] py-[1.6vw] text-[4vw] md:text-[0.8vw] font-medium text-[#5E646B]">
      {children}
    </span>
  );
}

function ContentCard({
  badge,
  children,
  description,
  id,
  title,
}: {
  badge: string;
  children: React.ReactNode;
  description?: string;
  id: string;
  title: string;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-28 overflow-hidden rounded-[26px] border border-[#e4e7e1] bg-white shadow-[0_16px_38px_rgba(35,44,37,0.035)]"
    >
      <header className="flex flex-col md:flex-row items-start justify-between gap-4 border-b border-[#eef0ec] px-[clamp(20px,3vw,32px)] py-[clamp(20px,3vw,27px)]">
        <div>
          <h2 className="text-[9vw] md:text-[2.8vw] font-normal leading-none tracking-[-0.075em]">
            {title}
          </h2>
          {description && <p className="mt-3 md:max-w-[42vw] text-[4.8vw] md:text-[0.9vw] leading-[1.55] text-[#788078]">{description}</p>}
        </div>
        <Badge>{badge}</Badge>
      </header>
      {children}
    </section>
  );
}

function GuideGrid({ items, sectionId }: { items: Guide[]; sectionId: string }) {
  return (
    <div className="grid md:grid-cols-2">
      {items.map((guide, index) => (
        <article
          key={guide.title}
          className={`flex min-h-[188px] flex-col px-[clamp(20px,3vw,32px)] py-7 ${
            index % 2 === 0 ? "md:border-r md:border-[#edf0eb]" : ""
          } ${index < items.length - 1 ? "border-b border-[#edf0eb]" : ""} ${
            index >= items.length - 2 ? "md:border-b-0" : ""
          }`}
        >
          <div className="flex justify-between gap-4 text-[4vw] md:text-[0.8vw] text-[#8A8F94]">
            <span>{guide.type}</span>
            <span>{guide.time}</span>
          </div>
          <h3 className="mt-7 text-[7vw] md:text-[1.4vw] font-medium tracking-[-0.035em] text-[#20231f]">
            {guide.title}
          </h3>
          <p className="mt-3 text-[5vw] md:text-[1vw] leading-[1.55] text-[#747b74]">{guide.description}</p>
          <a
            href={`#${sectionId}`}
            className="group mt-auto inline-flex items-center gap-2 pt-5 text-[4.5vw] md:text-[0.9vw] font-normal text-[#111111] transition-opacity "
          >
            {guide.action}
            <ArrowRight
              aria-hidden="true"
              className="h-[14px] w-[14px] transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={2.2}
            />
          </a>
        </article>
      ))}
    </div>
  );
}
type TopicId = "story" | "insights" | "launcher" | "trade" | "legal";
export default function ResourceBrowser() {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const [activeTopicId, setActiveTopicId] = useState<TopicId>("story");
  const filtered = useMemo(() => {
    const launcher = launcherGuides.filter((guide) =>
      includesQuery(query, "launcher product creation", guide.title, guide.description, guide.type, guide.time),
    );
    const trade = tradeGuides.filter((guide) =>
      includesQuery(query, "trade markets", guide.title, guide.description, guide.type, guide.time),
    );
    const legal = legalDocuments.filter((document) =>
      includesQuery(query, "legal compliance", document.title, document.description, document.tags),
    );

    return {
      story: includesQuery(query, "our story finance closer", storyCopy),
      insights: includesQuery(query, "our insights research market view", insight.title, insight.description),
      launcher,
      trade,
      legal,
    };
  }, [query]);

  const visibleTopics = useMemo(() => topics.filter((topic) => {
    if (topic.id === "story" || topic.id === "insights") return filtered[topic.id];
    return filtered[topic.id as "launcher" | "trade" | "legal"].length > 0;
  }), [filtered]);

  useEffect(() => {
    if (visibleTopics.length === 0) return;

    const visibleTopicIds = visibleTopics.map((topic) => topic.id);
    let frameId: number | null = null;

    const updateActiveTopic = () => {
      const marker = Math.min(window.innerHeight * 0.35, 260);
      let currentTopicId = visibleTopicIds[0];

      for (const topicId of visibleTopicIds) {
        const section = document.getElementById(topicId);
        if (!section) continue;

        if (section.getBoundingClientRect().top <= marker) {
          currentTopicId = topicId;
        } else {
          break;
        }
      }

      setActiveTopicId((previousTopicId) =>
        previousTopicId === currentTopicId ? previousTopicId : currentTopicId,
      );
    };

    const requestUpdate = () => {
      if (frameId !== null) return;
      frameId = window.requestAnimationFrame(() => {
        frameId = null;
        updateActiveTopic();
      });
    };

    updateActiveTopic();
    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);

    return () => {
      if (frameId !== null) window.cancelAnimationFrame(frameId);
      window.removeEventListener("scroll", requestUpdate);
      window.removeEventListener("resize", requestUpdate);
    };
  }, [visibleTopics]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_80px_50px,#ffffff_0,#f7f9f1_52%,#f5f8ee_100%)] px-5 pb-[clamp(4rem,7vw,6rem)] pt-[calc(72px+clamp(2.7rem,5vw,4.5rem))] text-[#171917] md:px-[8vw] lg:pt-[calc(max(80px,5.5556vw)+clamp(2.7rem,5vw,4.5rem))]">
      <div className="mx-auto w-full">
        <header className="grid gap-[8vw] md:gap-7  border-b border-[#e8ebe4] pb-[8vw] md:pb-[2vw] lg:grid-cols-[1fr_30vw] lg:items-end">
          <h1 className="text-[10vw] md:text-[4.8vw] font-normal leading-[1.02] tracking-[-0.06em]">
            Read the ideas behind onchain markets
          </h1>
          <p className="font-normal text-[4.5vw] md:text-[1.25vw] leading-[1.5] text-[#70757D] lg:justify-self-end">
            A simple knowledge base for Alloco. Explore the company story, market views, product notes, trading
            design, and the legal documents that support the platform.
          </p>
        </header>

        <div className="mt-[10vw] md:mt-[clamp(2rem,4vw,3.5rem)] grid items-start gap-6 lg:grid-cols-[19vw_minmax(0,1fr)] lg:gap-[clamp(28px,3vw,40px)]">
          <aside className="rounded-[20px] border border-[#e3e7e1] bg-white p-4 shadow-[0_16px_35px_rgba(25,33,26,0.035)] lg:sticky lg:top-28">
            <label className="flex py-[3vw] md:py-[0.6vw] items-center gap-[3.5vw] md:gap-[1vw] rounded-xl border border-[#e7eae5] px-3 text-[#939a93]">
              <Search
                aria-hidden="true"
                className="h-[2.5vw] w-[2.5vw] md:h-[0.7vw] md:w-[0.7vw] scale-x-[-1] text-current"
                strokeWidth={2}
              />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search resources"
                aria-label="Search page resources"
                className="min-w-0 flex-1 bg-transparent text-[4.5vw] md:text-[0.9vw] text-[#757575] outline-none placeholder:text-[#919891]"
              />
            </label>

            <p className="font-light mb-3 mt-6 px-2 text-[4vw] md:text-[0.8vw] text-[#9AA0A6]">Topics</p>
            <nav aria-label="Resource topics" className="space-y-1">
            {topics.map((topic) => {
              const visible = visibleTopics.some((entry) => entry.id === topic.id);
              const active = activeTopicId === topic.id;

              return (
                <a
                  key={topic.id}
                  href={`#${topic.id}`}
                  aria-disabled={!visible}
                  onClick={() => {
                    if (!visible) return;
                    setActiveTopicId(topic.id);
                  }}
                  className={`flex items-center justify-between rounded-[4vw] md:rounded-[0.8vw] border px-2.5 py-2 text-[4.8vw] md:text-[1vw] transition-colors ${
                    active
                      ? "border-[#e5e8e3] text-[#3e443e]"
                      : "border-transparent text-[#3e443e] hover:bg-[#f6f8f3]"
                  } ${visible ? "" : "pointer-events-none opacity-35"}`}
                >
                  <span>{topic.label}</span>
                  <span className="text-[4vw] md:text-[0.8vw] font-light text-[#9AA0A6]">
                    {topic.count}
                  </span>
                </a>
              );
            })}
            </nav>

            <p className="mt-4 border-t border-[#edf0eb] font-light px-2 pt-4 text-[4vw] md:text-[0.87vw] leading-[1.55] text-[#858A90]">
              Use this page as a public handbook. The legal section keeps the current document structure and direct
              download links.
            </p>
          </aside>

          <main className="flex min-w-0 flex-col gap-5">
            {visibleTopics.length === 0 && (
              <div className="rounded-[26px] border border-[#e4e7e1] bg-white px-8 py-14 text-center">
                <h2 className="text-xl font-medium tracking-[-0.04em]">No results found</h2>
                <p className="mt-3 text-sm text-[#788078]">Try another keyword or clear the search field.</p>
              </div>
            )}

            {filtered.story && (
              <ContentCard id="story" title="Our Story" badge="Company">
                <article className="m-[clamp(16px,2.4vw,24px)] h-[140vw] md:h-[min(78vh,30vw)] overflow-hidden rounded-[20px] border border-[#edf0e9] bg-[linear-gradient(110deg,#fff_55%,#f8fde9)] p-[clamp(12px,1.35vw,18px)] pr-[clamp(10px,1.1vw,15px)]">
                  <div className="story-scroll h-full overflow-y-auto px-[clamp(8px,1vw,12px)] py-[clamp(8px,1vw,12px)] pr-[clamp(22px,2.4vw,34px)]">
                    <h3 className="text-[8.5vw] md:text-[3.3vw] font-normal leading-none tracking-[-0.08em] text-[#111111]">
                      Finance, Closer
                    </h3>

                    <div className="mt-6 md:mt-8  space-y-3 md:space-y-6 text-[5vw] md:text-[1.15vw] font-light leading-[1.55] tracking-[-0.03em] text-[#2E3338]">
                      {storyCopy.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-10 grid gap-4 md:grid-cols-2">
                      {storyBenefits.map((item) => (
                        <div
                          key={item}
                          className="rounded-[18px] border border-[#E1E5DC] bg-white/55 px-[clamp(18px,2vw,26px)] py-[clamp(16px,1.8vw,22px)] text-[4.5vw] md:text-[clamp(14px,1vw,17px)] leading-[1.45] tracking-[-0.02em] text-[#30363A]"
                        >
                          {item}
                        </div>
                      ))}
                    </div>
                    <div className="mt-10  space-y-3 md:space-y-6 md:text-[clamp(16px,1.35vw,22px)] leading-[1.55] tracking-[-0.03em] text-[#30363A]">
                      <p>Alloco is not building another token platform.</p>
                      <p>
                        We are building the infrastructure for financial ownership in the internet age.
                      </p>
                  </div>
                  </div>
                </article>
              
              </ContentCard>
            )}

            {filtered.insights && (
              <ContentCard
                id="insights"
                title="Our Insights"
                badge="Research"
                description="Market notes on themes that may become onchain products: AI infrastructure, inflation exposure, stable yield, cross market arbitrage, and liquidity design."
              >
                <div className="grid gap-[clamp(28px,4vw,56px)] border-t border-[#e8ebe4] p-[clamp(24px,3.2vw,38px)] md:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)]">
                  <article className="flex min-w-0 flex-col">
                    <div className="flex w-full items-center justify-between text-[3.7vw] md:text-[clamp(12px,1vw,16px)] font-normal text-[#8A8F94]">
                      <p>Market view</p>
                      <p>Interest rate pricing</p>
                    </div>

                    <h3 className="mt-[8vw] md:mt-[1.2vw] text-[8vw] md:text-[1.72vw] font-normal leading-[1.05] tracking-[-0.055em] text-[#111111]">
                      {insight.title}
                    </h3>

                    <p className="mt-[6vw] md:mt-[clamp(20px,2vw,30px)] text-[5vw] md:text-[1.02vw] font-normal leading-[1.45] tracking-[-0.035em] text-[#747A82]">
                      {insight.description}
                    </p>

                    <a
                      href="https://x.com/alloco_fi/status/2050191978995020261?s=20"
                      target="_blank"
                      rel="noreferrer"
                      className="mt-[6vw] md:mt-auto flex  w-full py-[2.6vw] md:py-[1vw] items-center justify-center rounded-full border border-[#dfe3dd] bg-white/40 text-[4vw] md:text-[0.9vw] font-normal text-[#111111] transition-colors duration-300 hover:bg-[#f4f6f2]"
                    >
                      View original post on X
                    </a>
                  </article>

                  <div className="flex min-w-0 min-h-[62vw] items-center justify-center overflow-hidden rounded-[clamp(22px,2.4vw,34px)] border border-[#e1e5de] bg-[#f7f8f5] p-[clamp(18px,3.8vw,34px)] md:min-h-[28vw]">
                    <Image
                      src="/images/resource/insights.svg"
                      alt="Interest rate pricing framework diagram"
                      width={1024}
                      height={790}
                      className="h-auto max-h-full w-full max-w-full object-contain"
                    />
                  </div>
                </div>
              </ContentCard>
            )}

            {filtered.launcher.length > 0 && (
              <ContentCard
                id="launcher"
                title="Launcher"
                badge="Product creation"
                description="The Launcher helps users define a product idea, shape its risk profile, and prepare it for market presentation."
              >
                <GuideGrid items={filtered.launcher} sectionId="launcher" />
              </ContentCard>
            )}

            {filtered.trade.length > 0 && (
              <ContentCard
                id="trade"
                title="Trade"
                badge="Markets"
                description="Trade resources explain how prices form, how liquidity is routed, and how risk should be read before entering a position."
              >
                <GuideGrid items={filtered.trade} sectionId="trade" />
              </ContentCard>
            )}

            {filtered.legal.length > 0 && (
              <section
                id="legal"
                className="scroll-mt-28 overflow-hidden rounded-[26px] border border-[#e2e5e0] bg-white shadow-[0_14px_32px_rgba(25,32,27,0.05)]"
              >
                <header className="flex items-center justify-between bg-black px-[clamp(20px,3vw,32px)] py-[clamp(22px,3vw,30px)] text-white">
                  <h2 className="text-[8vw] md:text-[2.2vw] font-normal tracking-[-0.06em] pt-[2.5vw]">
                    Legal and Compliance
                  </h2>
                 
                </header>

                {filtered.legal.map((document) => (
                  <article
                    key={document.number}
                    className="grid gap-6 md:gap-4 border-b border-[#edf0eb] px-[clamp(18px,2.5vw,26px)] py-[clamp(18px,2.3vw,25px)] last:border-b-0 md:grid-cols-[4vw_1fr_auto] md:items-center"
                  >
                    <span className="flex text-[4.2vw] md:text-[1vw] h-[11.5vw] w-[11.5vw] md:h-[2.5vw] md:w-[2.5vw] items-center justify-center rounded-[8px] md:rounded-[12px] border border-[#e1e5de] font-['SF_Mono',ui-monospace,SFMono-Regular,Menlo,monospace]  text-[#111111]">
                      {document.number}
                    </span>
                    <div>
                      <div className="mb-2 flex flex-wrap gap-2">
                        {document.tags.map((tag) => (
                          <span key={tag} className="rounded-full border border-[#e1e5de] px-2.5 py-1 text-[3vw] md:text-[0.8vw] text-[#73777B]">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-[6vw] md:text-[1.4vw] font-medium tracking-[-0.035em]">
                        {document.title}
                      </h3>
                      <p className="mt-2  md:max-w-[42vw] text-[4.5vw] md:text-[1vw] leading-[1.55] text-[#666B70]">
                        {document.description}
                      </p>
                    </div>
                    <div className="flex items-center gap-[5vw] md:gap-[1.2vw] pl-2 md:pl-4">
                      <a href={document.file} target="_blank" rel="noreferrer" className="text-[4vw] md:text-[0.9vw] text-[#555555] hover:text-black">
                        Open
                      </a>
                      <a href={document.file} download className="rounded-full bg-black px-5 md:py-3 py-2 text-[4vw] md:text-[0.9vw] text-white hover:opacity-75">
                        Download
                      </a>
                    </div>
                  </article>
                ))}
              </section>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
