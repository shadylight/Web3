"use client"

import { Check, X, ShoppingCart, Sparkles, TrendingUp, Clock, Calendar } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"

interface DomainResult {
  name: string
  extension: string
  available: boolean
  price?: number
  premium?: boolean
  trending?: boolean
  registered?: string
  icann2026?: boolean
}

interface SearchResultsProps {
  query: string
  onClose?: () => void
}

export function SearchResults({ query, onClose }: SearchResultsProps) {
  // Mock data - در آینده با API واقعی جایگزین می‌شود
  const extensions = [".eth", ".crypto", ".nft", ".dao", ".web3", ".blockchain", ".wallet", ".defi"]

  const results: DomainResult[] = extensions.map((ext, index) => {
    const isAvailable = Math.random() > 0.3
    return {
      name: query,
      extension: ext,
      available: isAvailable,
      price: isAvailable ? Math.floor(Math.random() * 500) + 50 : undefined,
      premium: isAvailable && Math.random() > 0.7,
      trending: isAvailable && Math.random() > 0.8,
      registered: !isAvailable ? "2022-05-15" : undefined,
      icann2026: isAvailable && [".eth", ".nft", ".crypto", ".blockchain"].includes(ext),
    }
  })

  const availableCount = results.filter((r) => r.available).length

  return (
    <div className="fixed inset-0 z-50 bg-background/95 backdrop-blur-lg overflow-y-auto">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold font-display mb-2">
              نتایج جستجو برای <span className="text-primary">{query}</span>
            </h2>
            <p className="text-muted-foreground font-semibold">
              {availableCount} دامنه در دسترس از {results.length} پسوند
            </p>
          </div>
          <Button variant="ghost" size="lg" onClick={onClose}>
            <X className="h-6 w-6" />
          </Button>
        </div>

        {/* Results Grid */}
        <div className="grid gap-4 max-w-4xl mx-auto">
          {results.map((result, index) => (
            <div key={result.extension} className="group relative" style={{ animationDelay: `${index * 50}ms` }}>
              <div
                className={`
                relative p-6 rounded-2xl border-2 transition-all duration-300
                ${
                  result.available
                    ? "bg-card border-border hover:border-primary hover:shadow-lg hover:shadow-primary/20"
                    : "bg-muted/50 border-muted opacity-60"
                }
              `}
              >
                <div className="flex items-center justify-between gap-4">
                  {/* Domain Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-2xl font-bold truncate" dir="rtl">
                        {result.name}
                        {result.extension}
                      </h3>

                      {result.available ? (
                        <div className="flex items-center gap-2 text-green-500">
                          <Check className="h-5 w-5" />
                          <span className="text-sm font-semibold">موجود</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <X className="h-5 w-5" />
                          <span className="text-sm font-semibold">ثبت شده</span>
                        </div>
                      )}
                    </div>

                    {/* Badges */}
                    <div className="flex flex-wrap gap-2">
                      {result.premium && (
                        <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 border-0 font-bold">
                          <Sparkles className="h-3 w-3 ml-1" />
                          پریمیوم
                        </Badge>
                      )}
                      {result.trending && (
                        <Badge variant="secondary" className="font-bold">
                          <TrendingUp className="h-3 w-3 ml-1" />
                          پرطرفدار
                        </Badge>
                      )}
                      {result.icann2026 && (
                        <Badge className="bg-gradient-to-r from-green-500 to-emerald-500 border-0 text-white font-bold">
                          <Calendar className="h-3 w-3 ml-1" />
                          ICANN 2026
                        </Badge>
                      )}
                      {result.registered && (
                        <Badge variant="outline" className="font-semibold">
                          <Clock className="h-3 w-3 ml-1" />
                          ثبت شده در {result.registered}
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Price & Action */}
                  <div className="flex items-center gap-4">
                    {result.available && result.price && (
                      <div className="text-left">
                        <div className="text-3xl font-bold text-primary">${result.price}</div>
                        <div className="text-sm text-muted-foreground font-semibold">سالانه</div>
                      </div>
                    )}

                    {result.available ? (
                      <Button
                        size="lg"
                        className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 font-bold"
                      >
                        <ShoppingCart className="h-5 w-5 ml-2" />
                        خرید
                      </Button>
                    ) : (
                      <Button size="lg" variant="outline" disabled>
                        غیرقابل خرید
                      </Button>
                    )}
                  </div>
                </div>

                {/* Hover Effect */}
                {result.available && (
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Suggestions */}
        <div className="mt-12 max-w-4xl mx-auto">
          <h3 className="text-xl font-bold mb-4">پیشنهادات مشابه</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[`${query}nft`, `${query}dao`, `my${query}`, `${query}official`].map((suggestion) => (
              <button
                key={suggestion}
                className="p-4 rounded-xl bg-card border border-border hover:border-primary transition-all text-right font-semibold"
                dir="rtl"
              >
                <div className="font-bold">{suggestion}.eth</div>
                <div className="text-sm text-muted-foreground mt-1">موجود</div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
