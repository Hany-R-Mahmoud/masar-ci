import type { Metadata } from "next";
// TOKEN_POLICY_BATCHED_EXECUTION
import PwaProvider from "@/components/pwa/PwaProvider";
import "@/components/pwa/PwaInstallAction.css";
import "@/components/pwa/PwaInstallPrompt.css";
import { getSiteUrl } from "@/lib/site";
import "./globals.css";

// TOKEN_POLICY_BATCHED_EXECUTION

const siteUrl = getSiteUrl();
const siteTitle = "MasarCI — Visual DevOps Workbench";
const siteDescription =
  "Author and review Actions, Docker, Kubernetes, and Terraform artifacts locally with deterministic security evidence.";

export const metadata: Metadata = {
  metadataBase: siteUrl ? new URL(siteUrl) : undefined,
  title: { default: siteTitle, template: "%s · MasarCI" },
  description: siteDescription,
  icons: {
    icon: "/masar-ci.png",
    apple: "/icons/masar-ci-192.png",
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "MasarCI",
    statusBarStyle: "black-translucent",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#2d2f34",
  colorScheme: "dark",
} as const;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      {/* TOKEN_POLICY_BATCHED_EXECUTION */}
      <body className="min-h-full">
        <PwaProvider>
          {children}
        </PwaProvider>
      </body>
    </html>
  );
}
// TOKEN_POLICY_BATCHED_EXECUTION
