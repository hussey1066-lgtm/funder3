export const metadata = {
  title: "Funder",
  description: "Money • Opportunities • Services • Aftercare",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">

        {/* HEADER */}
        <header className="w-full border-b bg-white">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">

            <a href="/" className="text-2xl font-bold text-blue-700">
              funder
            </a>

            <nav className="hidden md:flex items-center gap-6 text-sm">
              <a href="/marketplace/property" className="hover:text-blue-700">Property</a>
              <a href="/marketplace/businesses" className="hover:text-blue-700">Businesses</a>
              <a href="/marketplace/vehicles" className="hover:text-blue-700">Vehicles</a>
              <a href="/marketplace/projects" className="hover:text-blue-700">Projects</a>
              <a href="/services/agents" className="hover:text-blue-700">Agents</a>
              <a href="/services/aftercare" className="hover:text-blue-700">Aftercare</a>
            </nav>

            <div className="flex items-center gap-3 text-sm">
              <a href="/login" className="hover:text-blue-700">Login</a>
              <a
                href="/register"
                className="px-3 py-1 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
              >
                Register
              </a>
            </div>

          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="min-h-[calc(100vh-4rem)]">
          {children}
        </main>

        {/* FOOTER */}
        <footer className="w-full border-t bg-white mt-10">
          <div className="max-w-6xl mx-auto px-6 py-6 text-xs text-gray-500 flex flex-col sm:flex-row justify-between gap-3">
            <span>© {new Date().getFullYear()} funder.com</span>
            <span>Money • Opportunities • Services • Aftercare</span>
          </div>
        </footer>

      </body>
    </html>
  );
}
