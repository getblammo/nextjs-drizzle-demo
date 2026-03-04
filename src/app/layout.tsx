import "./globals.css";
import { auth } from "@/lib/auth";

export const metadata = {
  title: "Next.js Drizzle Demo",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const user = session?.user;

  return (
    <html lang="en">
      <body>
        <nav>
          <a href="/">
            <strong>Drizzle Demo</strong>
          </a>
          <div>
            {user ? (
              <>
                <span>Hello, {user.name}</span>
                <a href="/dashboard">Dashboard</a>
                <a href="/api/auth/signout">Logout</a>
              </>
            ) : (
              <>
                <a href="/login">Login</a>
                <a href="/signup">Sign Up</a>
              </>
            )}
          </div>
        </nav>
        {children}
      </body>
    </html>
  );
}
