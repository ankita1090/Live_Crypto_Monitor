import "./globals.css";

// 🚀 REQUIREMENT CHECK: SEO IN NEXT.JS
export const metadata = {
  title: "Live Crypto Monitor | My Next.js Learning",
  description: "A simple mini project to demonstrate SSR, Routing, and SEO in Next.js.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-slate-50 text-slate-900 font-sans antialiased">
        
        {/* Permanent Top Header - [Covering: Project Structure/Basics] */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-50">
          <div className="max-w-3xl mx-auto px-4 py-4 flex justify-between items-center">
            <h1 className="font-bold text-xl text-blue-600 tracking-tight">CryptoNext</h1>
            <span className="text-xs font-semibold bg-blue-50 text-blue-700 px-3 py-1 rounded-full">
              Learning Assessment
            </span>
          </div>
        </header>

        {/* Baki saare pages ka content is {children} ki jagah load hoga */}
        <main className="max-w-3xl mx-auto px-4 py-8">
          {children}
        </main>

      </body>
    </html>
  );
}