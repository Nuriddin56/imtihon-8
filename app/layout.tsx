"use client";

import { ReactNode, useState } from "react";
import "./globals.css";
import { UserAbout } from "./page";

export default function RootLayout({ children }: { children: ReactNode }) {
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);

  return (
    <html lang="en">
      <body className="bg-gray-100 font-sans min-h-screen">
        <header className="bg-blue-500 text-white p-4 text-center text-xl font-bold">
          Users
        </header>
        <main className="p-6">
          {selectedUserId ? (
            <div className="max-w-md mx-auto bg-white p-6 rounded-lg shadow">
              <UserAbout
                id={selectedUserId}
                goBack={() => setSelectedUserId(null)}
              />
            </div>
          ) : (
            children
          )}
        </main>
      </body>
    </html>
  );
}
