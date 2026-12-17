import type { Metadata } from "next"
import { Inter, Anton } from "next/font/google"
import "./globals.css"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Newsletter } from "@/components/newsletter/newsletter"
import { Providers } from "./providers"
import { brand } from "@/config/brand"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })
const anton = Anton({ subsets: ["latin"], weight: "400", variable: "--font-display" })

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'),
  title: brand.metadata.defaultTitle,
  description: brand.metadata.defaultDescription,
  openGraph: {
    title: brand.metadata.defaultTitle,
    description: brand.metadata.defaultDescription,
    images: [brand.metadata.ogImage],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${anton.variable} font-sans overflow-x-hidden`}>
        <Providers>
          <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Newsletter />
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  )
}
