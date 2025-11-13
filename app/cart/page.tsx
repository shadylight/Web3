"use client"

import { Header } from "@/components/header"
import { SpaceBackground } from "@/components/space-background"
import { useCart } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Trash2, ShoppingBag, ArrowRight } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

const convertToRials = (usd: number) => {
  return (usd * 60000).toLocaleString("fa-IR")
}

export default function CartPage() {
  const { items, removeItem, clearCart, getTotalPrice } = useCart()
  const router = useRouter()

  const handleCheckout = () => {
    router.push("/checkout")
  }

  return (
    <main className="relative min-h-screen overflow-hidden">
      <SpaceBackground />
      <Header />

      <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl md:text-5xl font-black">
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">سبد خرید</span>
            </h1>
            {items.length > 0 && (
              <Button variant="outline" onClick={clearCart} className="font-semibold bg-card/50 backdrop-blur-sm">
                <Trash2 className="ml-2 h-4 w-4" />
                پاک کردن همه
              </Button>
            )}
          </div>

          {items.length === 0 ? (
            <Card className="p-12 text-center bg-card/50 backdrop-blur-sm">
              <ShoppingBag className="h-20 w-20 mx-auto mb-6 text-muted-foreground" />
              <h2 className="text-2xl font-bold mb-4">سبد خرید شما خالی است</h2>
              <p className="text-muted-foreground mb-6 font-medium">دامنه‌های Web3 مورد علاقه خود را انتخاب کنید</p>
              <Link href="/">
                <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 font-bold">
                  <ArrowRight className="ml-2 h-4 w-4" />
                  بازگشت به صفحه اصلی
                </Button>
              </Link>
            </Card>
          ) : (
            <div className="space-y-6">
              {items.map((item) => (
                <Card
                  key={item.id}
                  className="p-6 bg-card/50 backdrop-blur-sm border-border hover:border-primary transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-2xl font-black text-foreground mb-2">{item.name}</h3>
                      <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-sm border border-primary/30 font-bold">
                        {item.category}
                      </span>
                    </div>
                    <div className="flex items-center gap-6">
                      <div className="text-left">
                        <div className="text-2xl font-black text-primary">{convertToRials(item.priceUSD)} ریال</div>
                        <div className="text-sm text-muted-foreground font-medium">{item.price}</div>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeItem(item.id)}
                        className="text-destructive hover:text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                </Card>
              ))}

              <Card className="p-6 bg-gradient-to-br from-primary/10 to-secondary/10 border-primary/30 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-6">
                  <span className="text-xl font-bold">مجموع:</span>
                  <div className="text-left">
                    <div className="text-3xl font-black text-primary">{convertToRials(getTotalPrice())} ریال</div>
                    <div className="text-lg text-muted-foreground font-semibold">
                      {items.reduce((sum, item) => sum + Number.parseFloat(item.price.split(" ")[0]), 0).toFixed(1)} ETH
                    </div>
                  </div>
                </div>
                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 text-lg font-black"
                  onClick={handleCheckout}
                >
                  ادامه خرید
                  <ArrowRight className="mr-2 h-5 w-5" />
                </Button>
              </Card>
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
