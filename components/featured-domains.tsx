"use client"

import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Calendar } from "lucide-react"
import { useCart } from "@/hooks/use-cart"
import { useRouter } from "next/navigation"

const convertToRials = (usd: number) => {
  return (usd * 60000).toLocaleString("fa-IR")
}

const domains = [
  { id: "1", name: "crypto.eth", price: "50 ETH", priceUSD: 150000, category: "پریمیوم", icann2026: true },
  { id: "2", name: "metaverse.crypto", price: "35 ETH", priceUSD: 105000, category: "محبوب", icann2026: false },
  { id: "3", name: "defi.nft", price: "28 ETH", priceUSD: 84000, category: "جدید", icann2026: true },
  { id: "4", name: "web3.dao", price: "42 ETH", priceUSD: 126000, category: "پریمیوم", icann2026: false },
  { id: "5", name: "blockchain.eth", price: "55 ETH", priceUSD: 165000, category: "ویژه", icann2026: true },
  { id: "6", name: "nft.crypto", price: "38 ETH", priceUSD: 114000, category: "محبوب", icann2026: true },
]

export function FeaturedDomains() {
  const { addItem } = useCart()
  const router = useRouter()

  const handleBuy = (domain: (typeof domains)[0]) => {
    addItem(domain)
    router.push("/cart")
  }

  return (
    <section className="container mx-auto px-4 py-20" id="domains">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-black mb-4">
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            دامنه‌های ویژه
          </span>
        </h2>
        <p className="text-muted-foreground text-lg font-semibold">بهترین دامنه‌های Web3 را کشف کنید</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {domains.map((domain, index) => (
          <Card
            key={domain.name}
            className="group relative overflow-hidden bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-all duration-300 hover:scale-105"
            style={{ animationDelay: `${index * 100}ms` }}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>

            <div className="relative p-6 space-y-4">
              <div className="flex items-start justify-between">
                <div className="space-y-2 flex-1">
                  <h3 className="text-2xl font-black text-foreground group-hover:text-primary transition-colors">
                    {domain.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm border border-primary/30 font-bold">
                      {domain.category}
                    </span>
                    {domain.icann2026 && (
                      <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 border-0 text-white font-bold">
                        <Calendar className="h-3 w-3 ml-1" />
                        ICANN 2026
                      </Badge>
                    )}
                  </div>
                </div>
                <Sparkles className="h-6 w-6 text-secondary animate-twinkle" />
              </div>

              <div className="pt-4 border-t border-border">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-muted-foreground font-semibold">قیمت:</span>
                  <div className="text-left">
                    <div className="text-2xl font-black text-primary">{convertToRials(domain.priceUSD)} ریال</div>
                    <div className="text-sm text-muted-foreground font-medium">{domain.price}</div>
                  </div>
                </div>

                <Button
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 font-bold mt-2"
                  onClick={() => handleBuy(domain)}
                >
                  خرید دامنه
                </Button>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
