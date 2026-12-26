import React, { useState, useEffect } from "react";

const DEFAULT_PROXY_URL =
  "https://script.google.com/macros/s/AKfycbzby8TrpAWiB34sQm6V-5AEpI2E7k-r3B2EGxtYOuM-mAIqkXaqjPPXgJhVRTq8ZLX-/exec";

const FEATURED_STOCKS = [
  {
    id: "loblaw", name: "Loblaw Companies Ltd.", ticker: "L.TO", exchange: "TSX", currency: "CAD",
    sector: "Grocery & Pharmacy", riskLevel: "Low-Moderate", price: 178.4, change: "+1.15%", isUp: true,
    revenue: "$60.4B CAD", netIncome: "$2.15B CAD", revNum: 60.4, niNum: 2.15, eps: "$6.85", dividend: "$1.90 / yr", divNum: 1.9,
    clue: "Operates No Frills, Loblaws, Real Canadian Superstore, and Shoppers Drug Mart across Canada.",
    news: [
      { source: "Retail Watch", headline: "Discount Grocery Banners Drive Higher Store Traffic", summary: "More Canadian families shop at No Frills and Maxi." },
      { source: "Supply Chain", headline: "Suppliers Signal Modest Produce Cost Increases", summary: "Weather and shipping pushed wholesale food costs slightly higher." },
      { source: "Sustainability", headline: "Grocers Expand Food-Waste Reduction Targets", summary: "Supermarkets roll out food donation and plastic reduction goals." }
    ]
  },
  {
    id: "saputo", name: "Saputo Inc.", ticker: "SAP.TO", exchange: "TSX", currency: "CAD",
    sector: "Dairy & Food Products", riskLevel: "Low-Moderate", price: 45.5, change: "+0.88%", isUp: true,
    revenue: "$17.8B CAD", netIncome: "$0.69B CAD", revNum: 17.8, niNum: 0.69, eps: "$1.67", dividend: "$0.80 / yr", divNum: 0.8,
    clue: "Headquartered in Montréal! One of the top 10 dairy processors in the world.",
    news: [
      { source: "Food & Ag", headline: "Global Cheese Demand Supports Export Volumes", summary: "Steady restaurant and retail cheese demand supports North American sales." },
      { source: "Commodity Desk", headline: "Raw Milk Costs & Currency Rates Influence Margins", summary: "Changes in milk prices and CAD/USD rates affect quarterly profit." },
      { source: "Sustainability", headline: "Dairy Plants Invest in Water Conservation", summary: "Upgrading refrigeration and water systems lowers emissions." }
    ]
  },
  {
    id: "tsla", name: "Tesla, Inc.", ticker: "TSLA", exchange: "NASDAQ", currency: "USD",
    sector: "EV & Clean Energy", riskLevel: "High Volatility", price: 220.5, change: "+2.45%", isUp: true,
    revenue: "$96.77B USD", netIncome: "$14.97B USD", revNum: 96.77, niNum: 14.97, eps: "$4.30", dividend: "$0.00 / yr", divNum: 0,
    clue: "Designs electric vehicles, solar panels, and grid battery storage products worldwide.",
    news: [
      { source: "Market Brief", headline: "Tesla Expands Supercharger Network Access", summary: "Opening fast-charging stations to other automakers creates a new service business." },
      { source: "Industry Desk", headline: "Rising Global Competition in Electric Vehicles", summary: "Price cuts to compete with rivals can squeeze automotive profit margins." },
      { source: "ESG & Strategy", headline: "Advancements in Full Self-Driving Technology", summary: "Automated driving updates attract investor attention to future software sales." }
    ]
  },
  {
    id: "shopify", name: "Shopify Inc.", ticker: "SHOP.TO", exchange: "TSX", currency: "CAD",
    sector: "E-Commerce Software", riskLevel: "High Growth", price: 148.2, change: "+2.84%", isUp: true,
    revenue: "$8.9B USD", netIncome: "$1.32B USD", revNum: 8.9, niNum: 1.32, eps: "$1.02", dividend: "$0.00 / yr", divNum: 0,
    clue: "Founded in Ottawa, Ontario! Builds online store software and payment tools worldwide.",
    news: [
      { source: "Tech Pulse", headline: "Merchants Report Strong Mobile Checkout Volume", summary: "More shoppers buy on mobile using one-tap checkout." },
      { source: "Digital Commerce", headline: "Competition Grows Among AI Small-Business Tools", summary: "Rival platforms launch automated storefront builders." },
      { source: "Retail Monitor", headline: "Online Brands Open Physical Pop-Up Shops", summary: "Merchants sync online stores with in-person POS hardware." }
    ]
  },
  {
    id: "apple", name: "Apple Inc.", ticker: "AAPL", exchange: "NASDAQ", currency: "USD",
    sector: "Consumer Electronics & Services", riskLevel: "Moderate", price: 228.5, change: "+1.42%", isUp: true,
    revenue: "$391.0B USD", netIncome: "$93.7B USD", revNum: 391.0, niNum: 93.7, eps: "$6.08", dividend: "$1.00 / yr", divNum: 1.0,
    clue: "Designs iPhone, Mac, iPad, Apple Watch, and digital services like App Store and iCloud.",
    news: [
      { source: "Hardware & AI", headline: "On-Device AI Features Spark Smartphone Upgrades", summary: "New AI software encourages customers to upgrade devices." },
      { source: "Services Report", headline: "Paid Cloud & Media Subscriptions Hit All-Time High", summary: "Monthly subscriptions are a fast-growing revenue source." },
      { source: "Supply Chain", headline: "Assembly Factories Diversify Across Multiple Countries", summary: "Expanding production across India, Vietnam, and China reduces risk." }
    ]
  },
  {
    id: "disney", name: "The Walt Disney Company", ticker: "DIS", exchange: "NYSE", currency: "USD",
    sector: "Entertainment & Parks", riskLevel: "Moderate", price: 112.3, change: "+0.78%", isUp: true,
    revenue: "$91.4B USD", netIncome: "$4.97B USD", revNum: 91.4, niNum: 4.97, eps: "$2.72", dividend: "$0.90 / yr", divNum: 0.9,
    clue: "Operates Disney+, Pixar, Marvel, ESPN, and theme parks/resorts worldwide.",
    news: [
      { source: "Streaming Desk", headline: "Streaming Bundles & Ad Tiers Boost Profitability", summary: "Family bundles and ad-supported plans turned streaming profitable." },
      { source: "Travel Report", headline: "Theme Park & Cruise Bookings Remain Steady", summary: "Family vacation demand generates strong cashflow." },
      { source: "Media Watch", headline: "Traditional Cable TV Viewership Continues to Decline", summary: "Fewer households subscribe to traditional cable channels." }
    ]
  }
];

const MATCH_POOL = [
  { ticker: "TSLA", name: "Tesla, Inc.", exchange: "NASDAQ", currency: "USD", hint: "US electric vehicle & clean energy maker" },
  { ticker: "SAP.TO", name: "Saputo Inc.", exchange: "TSX", currency: "CAD", hint: "Montréal dairy processor (.TO suffix)" },
  { ticker: "TD.TO", name: "TD Bank", exchange: "TSX", currency: "CAD", hint: "Major Canadian bank on TSX" },
  { ticker: "NVDA", name: "NVIDIA Corp.", exchange: "NASDAQ", currency: "USD", hint: "US AI chip & GPU designer" },
  { ticker: "DIS", name: "Walt Disney Co.", exchange: "NYSE", currency: "USD", hint: "US entertainment & theme park giant" },
  { ticker: "SHOP.TO", name: "Shopify Inc.", exchange: "TSX", currency: "CAD", hint: "Ottawa e-commerce tech (.TO suffix)" },
  { ticker: "RBLX", name: "Roblox Corp.", exchange: "NYSE", currency: "USD", hint: "US online gaming platform on NYSE" },
  { ticker: "ENB.TO", name: "Enbridge Inc.", exchange: "TSX", currency: "CAD", hint: "Calgary pipeline & utility company" },
  { ticker: "PNG.V", name: "Kraken Robotics Inc.", exchange: "TSXV", currency: "CAD", hint: "Canadian sonar tech (.V Venture)" }
];

export default function App() {
  const [step, setStep] = useState(1);
  const [stocks, setStocks] = useState(FEATURED_STOCKS);
  const [active, setActive] = useState(FEATURED_STOCKS[0]);
  const [searchQ, setSearchQ] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchMsg, setSearchMsg] = useState("");
  const [studentName, setStudentName] = useState("");
  const [studentClass, setStudentClass] = useState("");

  // Gamified Mix & Match state
  const [matchRound, setMatchRound] = useState([]);
  const [matchPicks, setMatchPicks] = useState({});
  const [matchResult, setMatchResult] = useState(null);

  // Portfolio Simulator state
  const [cash, setCash] = useState(10000);
  const [holdings, setHoldings] = useState([]);
  const [buyQty, setBuyQty] = useState(5);

  // Math lab state
  const [m1, setM1] = useState("");
  const [m1Fb, setM1Fb] = useState("");

  const newMatchRound = () => {
    const picked = [...MATCH_POOL].sort(() => Math.random() - 0.5).slice(0, 3);
    setMatchRound(picked);
    setMatchPicks({});
    setMatchResult(null);
  };

  useEffect(() => {
    newMatchRound();
  }, []);

  const handleSearch = async () => {
    const q = searchQ.trim();
    if (!q) return;
    setSearching(true);
    setSearchMsg("Searching North American exchanges...");
    try {
      const res = await fetch(DEFAULT_PROXY_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({ query: q })
      });
      const d = await res.json();
      setSearching(false);
      if (!d.found) {
        setSearchMsg(d.error || `Could not verify "${q}". Try an exact ticker like TSLA or TD.TO.`);
        return;
      }
      const ex = d.exchange || "NASDAQ";
      const cur = d.currency || (["TSX", "TSXV", "CSE", "CBOE"].includes(ex) ? "CAD" : "USD");
      const newObj = {
        id: "live-" + d.ticker,
        name: d.name,
        ticker: d.ticker,
        exchange: ex,
        currency: cur,
        sector: d.sector || "Public Equity",
        riskLevel: "Moderate-High",
        price: parseFloat(d.price) || 50,
        change: d.change || "Live",
        isUp: true,
        revenue: d.revenue || "See Filing",
        netIncome: d.netIncome || "See Filing",
        revNum: parseFloat(d.revNum) || 10,
        niNum: parseFloat(d.niNum) || 1,
        eps: d.eps || "N/A",
        dividend: d.dividend || "$0.00 / yr",
        divNum: parseFloat(String(d.dividend || "0").replace(/[^0-9.]/g, "")) || 0,
        clue: d.clue || `${d.name} trades on ${ex}.`,
        news: Array.isArray(d.news) && d.news.length === 3 ? d.news : FEATURED_STOCKS[0].news
      };
      setStocks((prev) => (prev.some((x) => x.ticker === newObj.ticker) ? prev : [newObj, ...prev]));
      setActive(newObj);
      setSearchMsg(`✅ Loaded ${newObj.name} (${newObj.ticker} • $${newObj.price.toFixed(2)} ${cur})`);
    } catch {
      setSearching(false);
      setSearchMsg("Search connection busy—select a starter stock below.");
    }
  };

  const checkMatches = () => {
    let score = 0;
    const statuses = matchRound.map((item, i) => {
      const p = matchPicks[i] || {};
      const ok = p.ex === item.exchange && p.cur === item.currency;
      if (ok) score++;
      return ok;
    });
    setMatchResult({ score, statuses });
  };

  const buyShares = () => {
    const qty = parseInt(buyQty, 10) || 0;
    if (qty < 1 || qty * active.price > cash) return;
    setCash((c) => Math.round((c - qty * active.price) * 100) / 100);
    setHoldings((prev) => {
      const ex = prev.find((h) => h.stock.ticker === active.ticker);
      if (ex) return prev.map((h) => (h.stock.ticker === active.ticker ? { ...h, qty: h.qty + qty } : h));
      return [...prev, { stock: active, qty }];
    });
  };

  const checkProfitMargin = () => {
    const ans = Math.round((active.niNum / active.revNum) * 1000) / 10;
    const ok = Math.abs(parseFloat(m1) - ans) <= 0.2;
    setM1Fb(ok ? `✅ Correct! ${ans}%` : `Hint: (${active.niNum} ÷ ${active.revNum}) × 100 = ${ans}%`);
  };

  const steps = ["1. Search & Game", "2. Company Story", "3. Math Lab", "4. News Clues", "5. Portfolio"];

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <header className="bg-slate-900 text-white border-b-4 border-lime-400 px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src="/logo.png" alt="JA Stock Detective logo" className="w-10 h-10 rounded-lg object-contain bg-slate-800" onError={(e) => { e.currentTarget.style.display = "none"; }} />
            <div>
              <h1 className="text-lg font-extrabold tracking-tight">JA Stock Detective</h1>
              <p className="text-xs text-slate-300">TSX • TSXV • CSE • NASDAQ • NYSE | Grade 8 Financial Literacy</p>
            </div>
          </div>
          <div className="text-xs font-bold bg-lime-400/20 text-lime-300 border border-lime-400 px-3 py-1 rounded-full">
            Active: {active.ticker} (${active.price.toFixed(2)} {active.currency})
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto p-4 space-y-4">
        <div className="bg-white p-3 rounded-xl border border-slate-200 grid sm:grid-cols-2 gap-3">
          <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Student Name" value={studentName} onChange={(e) => setStudentName(e.target.value)} />
          <input className="border rounded-lg px-3 py-2 text-sm" placeholder="Class / Period" value={studentClass} onChange={(e) => setStudentClass(e.target.value)} />
        </div>

        <nav className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {steps.map((label, i) => (
            <button key={label} onClick={() => setStep(i + 1)} className={`p-2 rounded-xl text-xs font-bold border-2 transition ${step === i + 1 ? "bg-slate-900 text-lime-300 border-slate-900" : "bg-white text-slate-700 border-slate-200 hover:border-teal-500"}`}>
              {label}
            </button>
          ))}
        </nav>

        {step === 1 && (
          <section className="space-y-4">
            <div className="bg-slate-900 text-white p-4 rounded-2xl border-2 border-teal-500 space-y-2">
              <h2 className="font-bold text-lime-400">🔍 Live North American Stock Search</h2>
              <div className="flex gap-2">
                <input className="flex-1 rounded-lg px-3 py-2 text-sm text-slate-900" placeholder="Search company or ticker (e.g., TSLA, Saputo, TD.TO)..." value={searchQ} onChange={(e) => setSearchQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && handleSearch()} />
                <button disabled={searching} onClick={handleSearch} className="bg-lime-400 text-slate-900 font-bold px-4 py-2 rounded-lg text-sm">
                  {searching ? "Searching..." : "Search"}
                </button>
              </div>
              {searchMsg && <p className="text-xs text-lime-200 font-medium">{searchMsg}</p>}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {stocks.map((s) => (
                <button key={s.id} onClick={() => setActive(s)} className={`text-left p-3 rounded-xl border-2 transition bg-white ${active.id === s.id ? "border-teal-600 bg-teal-50" : "border-slate-200 hover:border-teal-400"}`}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="bg-slate-900 text-lime-300 font-bold px-2 py-0.5 rounded">{s.ticker}</span>
                    <span className="text-slate-500 font-semibold">{s.exchange} • {s.currency}</span>
                  </div>
                  <div className="font-bold text-sm">{s.name}</div>
                  <div className="text-xs text-slate-500">{s.sector}</div>
                  <div className="font-bold text-sm mt-2">${s.price.toFixed(2)} {s.currency}</div>
                </button>
              ))}
            </div>

            <div className="bg-slate-900 text-white p-4 rounded-2xl border-2 border-lime-400 space-y-3">
              <div className="flex flex-wrap justify-between items-center gap-2">
                <h3 className="font-extrabold text-lime-400">🎮 Detective Byte’s 3-Stock Mix & Match Challenge</h3>
                <div className="flex gap-2 items-center">
                  <span className="text-xs bg-lime-400 text-slate-900 font-bold px-3 py-1 rounded-full">
                    {matchResult ? `Matched: ${matchResult.score} / 3` : "Matched: 0 / 3"}
                  </span>
                  <button onClick={newMatchRound} className="text-xs bg-slate-700 hover:bg-slate-600 px-3 py-1 rounded-lg font-bold">
                    🔀 New 3 Stocks
                  </button>
                </div>
              </div>
              <div className="space-y-2">
                {matchRound.map((item, i) => (
                  <div key={item.ticker} className="bg-slate-800 p-3 rounded-xl grid sm:grid-cols-4 gap-2 items-center">
                    <div>
                      <span className="bg-lime-400 text-slate-900 font-bold text-xs px-2 py-0.5 rounded mr-2">{item.ticker}</span>
                      <span className="font-bold text-sm">{item.name}</span>
                      <p className="text-xs text-slate-400 mt-1">{item.hint}</p>
                    </div>
                    <select className="text-slate-900 text-xs font-bold rounded-lg px-2 py-2" value={matchPicks[i]?.ex || ""} onChange={(e) => setMatchPicks((p) => ({ ...p, [i]: { ...p[i], ex: e.target.value } }))}>
                      <option value="">-- Exchange --</option>
                      <option value="TSX">TSX</option>
                      <option value="TSXV">TSXV</option>
                      <option value="NASDAQ">NASDAQ</option>
                      <option value="NYSE">NYSE</option>
                    </select>
                    <select className="text-slate-900 text-xs font-bold rounded-lg px-2 py-2" value={matchPicks[i]?.cur || ""} onChange={(e) => setMatchPicks((p) => ({ ...p, [i]: { ...p[i], cur: e.target.value } }))}>
                      <option value="">-- Currency --</option>
                      <option value="CAD">CAD ($)</option>
                      <option value="USD">USD ($)</option>
                    </select>
                    <div className="text-center font-bold text-lg">
                      {matchResult ? (matchResult.statuses[i] ? "✅" : "❌") : "❓"}
                    </div>
                  </div>
                ))}
              </div>
              <button onClick={checkMatches} className="bg-lime-400 text-slate-900 font-extrabold px-4 py-2 rounded-lg text-sm">
                ⚡ Check My 3 Matches
              </button>
            </div>
          </section>
        )}

        {step === 2 && (
          <section className="bg-white p-5 rounded-2xl border border-slate-200 space-y-3">
            <h2 className="font-extrabold text-lg">Company Story: {active.name} ({active.ticker})</h2>
            <p className="bg-teal-50 border border-teal-300 text-teal-900 p-3 rounded-xl text-sm">💡 {active.clue}</p>
            <textarea className="w-full border rounded-lg p-3 text-sm" rows={3} placeholder="What products or services does this company sell?" />
            <textarea className="w-full border rounded-lg p-3 text-sm" rows={3} placeholder="Is this industry growing or shrinking over the next 5 years? Why?" />
          </section>
        )}

        {step === 3 && (
          <section className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
            <h2 className="font-extrabold text-lg">Grade 8 Math Lab: {active.ticker}</h2>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-slate-50 p-3 rounded-xl border"><div className="text-xs text-slate-500">Revenue</div><div className="font-bold">{active.revenue}</div></div>
              <div className="bg-slate-50 p-3 rounded-xl border"><div className="text-xs text-slate-500">Net Income</div><div className="font-bold">{active.netIncome}</div></div>
              <div className="bg-slate-50 p-3 rounded-xl border"><div className="text-xs text-slate-500">EPS</div><div className="font-bold">{active.eps}</div></div>
              <div className="bg-slate-50 p-3 rounded-xl border"><div className="text-xs text-slate-500">Dividend</div><div className="font-bold">{active.dividend}</div></div>
            </div>
            <div className="bg-slate-900 text-white p-4 rounded-xl space-y-2">
              <div className="font-bold text-lime-400">Net Profit Margin % = (Net Income ÷ Revenue) × 100</div>
              <div className="flex gap-2 items-center">
                <input type="number" step="0.1" className="rounded-lg px-3 py-2 text-slate-900 text-sm w-32" placeholder="%" value={m1} onChange={(e) => setM1(e.target.value)} />
                <button onClick={checkProfitMargin} className="bg-lime-400 text-slate-900 font-bold px-4 py-2 rounded-lg text-sm">Check</button>
              </div>
              {m1Fb && <div className="text-sm font-bold text-lime-300">{m1Fb}</div>}
            </div>
          </section>
        )}

        {step === 4 && (
          <section className="grid sm:grid-cols-3 gap-3">
            {active.news.map((n, i) => (
              <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 space-y-2">
                <div className="text-xs font-bold uppercase text-teal-600">{n.source} • Clue #{i + 1}</div>
                <h3 className="font-bold text-sm">{n.headline}</h3>
                <p className="text-xs text-slate-600">{n.summary}</p>
              </div>
            ))}
          </section>
        )}

        {step === 5 && (
          <section className="bg-white p-5 rounded-2xl border border-slate-200 space-y-4">
            <div className="flex flex-wrap justify-between items-center gap-2">
              <h2 className="font-extrabold text-lg">$10,000 Practice Portfolio</h2>
              <div className="font-bold text-teal-700">Cash Remaining: ${cash.toFixed(2)}</div>
            </div>
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-sm font-bold">{active.ticker} (${active.price.toFixed(2)})</span>
              <input type="number" min="1" className="border rounded-lg px-3 py-1.5 w-20 text-sm" value={buyQty} onChange={(e) => setBuyQty(e.target.value)} />
              <button onClick={buyShares} className="bg-teal-600 text-white font-bold px-4 py-1.5 rounded-lg text-sm">+ Buy Shares</button>
            </div>
            {holdings.length > 0 && (
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white text-left">
                    <th className="p-2">Ticker</th>
                    <th className="p-2">Shares</th>
                    <th className="p-2">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {holdings.map((h) => (
                    <tr key={h.stock.ticker} className="border-b">
                      <td className="p-2 font-bold">{h.stock.ticker}</td>
                      <td className="p-2">{h.qty}</td>
                      <td className="p-2">${(h.qty * h.stock.price).toFixed(2)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>
        )}
      </main>
    </div>
  );
}
