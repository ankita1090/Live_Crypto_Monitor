// 🚀 REQUIREMENT CHECK: SERVER-SIDE RENDERING (SSR)
// Yeh line Next.js ko instruction deti hai ki is page ko cache mat karo, har request par fresh banao.
export const dynamic = "force-dynamic";

// Backend Server-Side Function jo live internet se data layega
async function fetchCryptoPrices() {
  const response = await fetch(
    "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true",
    { cache: "no-store" } // Bypasses static caching to ensure pure SSR behavior
  );

  if (!response.ok) {
    throw new Error("Failed to fetch fresh prices from server node.");
  }
  return response.json();
}

export default async function HomePage() {
  // Yeh data fetch seedhe server par ho raha hai, browser ke network tab me nahi dikhega!
  const marketData = await fetchCryptoPrices();
  const serverTimestamp = new Date().toLocaleTimeString();

  return (
    <div className="space-y-6">
      
      {/* SSR Indicator Badge */}
      <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
            Live Server-Side Rendered (SSR) Active
          </span>
        </div>
        <p className="text-sm text-emerald-700 mt-1">
          This layout was generated on the backend server at:{" "}
          <strong className="font-mono font-bold bg-white px-2 py-0.5 rounded border border-emerald-100">
            {serverTimestamp}
          </strong>
        </p>
      </div>

      <div className="border-b pb-4">
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Main Market Dashboard</h1>
        <p className="text-slate-500 text-sm mt-1">Demonstrating data hydration via Next.js server components.</p>
      </div>

      {/* Crypto Cards UI Grid */}
      <div className="grid gap-4 sm:grid-cols-3">
        {Object.entries(marketData).map(([name, info]) => (
          <div key={name} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">{name}</h2>
            <p className="text-2xl font-black text-slate-900 mt-2 tracking-tight">
              ${info.usd.toLocaleString()}
            </p>
            <span
              className={`text-xs font-bold inline-block mt-2 px-2 py-0.5 rounded-md ${
                info.usd_24h_change >= 0 
                  ? "bg-emerald-50 text-emerald-700" 
                  : "bg-rose-50 text-rose-700"
              }`}
            >
              {info.usd_24h_change >= 0 ? "▲ +" : "▼ "}
              {info.usd_24h_change.toFixed(2)}%
            </span>
          </div>
        ))}
      </div>

    </div>
  );
}