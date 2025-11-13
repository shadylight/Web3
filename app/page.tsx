"use client"

import { useState } from "react"
import { SpaceBackground } from "@/components/space-background"
import { DomainSearch } from "@/components/domain-search"
import { FeaturedDomains } from "@/components/featured-domains"
import { Features } from "@/components/features"
import { Header } from "@/components/header"
import { SearchResults } from "@/components/search-results"
import { InvestmentCTA } from "@/components/investment-cta"

export default function Home() {
  const [searchQuery, setSearchQuery] = useState<string | null>(null)

  return (
    <main className="relative min-h-screen overflow-hidden">
      <SpaceBackground />
      <Header />

      <div className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-4 pt-24 pb-16">
          <div className="text-center space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-balance leading-tight">
              <span className="inline-block bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-float animate-shimmer">
                دامنه Web3 خود را
              </span>
              <br />
              <span className="text-foreground animate-glow-pulse">پیدا کنید</span>
            </h1>

            <p className="text-xl md:text-2xl lg:text-3xl font-bold text-balance max-w-4xl mx-auto animate-glow-pulse leading-relaxed">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
                با دامنه های بلاکچین از آینده اینترنت سهم داشته باشید
              </span>
            </p>

            <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto font-semibold">
              مالکیت واقعی • امنیت کامل • معاملات فوری
            </p>

            <div className="pt-4">
              <DomainSearch onSearch={setSearchQuery} />
            </div>
          </div>
        </section>

        <InvestmentCTA />
        <FeaturedDomains />
        <Features />
      </div>

      {searchQuery && <SearchResults query={searchQuery} onClose={() => setSearchQuery(null)} />}
    </main>
  )
}
