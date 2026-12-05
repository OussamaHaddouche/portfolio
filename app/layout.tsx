import type { Metadata, Viewport } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { profile } from "@/content/profile";
import "@/styles/theme.css";
import ThemeColorSync from "@/ui/theme/ThemeColorSync.component";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  // unset: Next falls back to localhost in dev and the deployment URL on Vercel
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL
    ? new URL(process.env.NEXT_PUBLIC_SITE_URL)
    : undefined,
  title: profile.name,
  description: profile.summary,
  manifest: "/brand/site.webmanifest",
  icons: {
    icon: [
      { url: "/brand/favicon.ico", sizes: "48x48" },
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    title: profile.name,
    description: profile.summary,
    images: [{ url: "/brand/og-image.png", width: 1200, height: 630 }],
  },
};

// first paint only (metadata can't read CSS vars): mirror of --background in styles/theme.css.
// ThemeColorSync updates it when the visitor picks a theme.
export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111317" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable}`}
      suppressHydrationWarning
    >
      <body className="flex min-h-dvh flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          storageKey="askme-theme"
          disableTransitionOnChange
        >
          <ThemeColorSync />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
