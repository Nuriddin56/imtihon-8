import "./globals.css";

export const metadata = {
  title: "User List App",
  description: "Next.js example",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-100 min-h-screen p-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-center">User List App</h1>
        </header>
        <main className="max-w-3xl mx-auto">{children}</main>
      </body>
    </html>
  );
}
