"use client"

import { Header } from "@/components/header"
import { SpaceBackground } from "@/components/space-background"
import { useCart } from "@/hooks/use-cart"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Wallet, CreditCard, Bitcoin } from "lucide-react"
import { useState } from "react"
import { useRouter } from "next/navigation"

const convertToRials = (usd: number) => {
  return (usd * 60000).toLocaleString("fa-IR")
}

export default function CheckoutPage() {
  const { items, getTotalPrice, clearCart } = useCart()
  const router = useRouter()
  const [paymentMethod, setPaymentMethod] = useState<"wallet" | "card" | "crypto">("wallet")

  const handlePurchase = () => {
    // Simulate purchase
    alert("خرید با موفقیت انجام شد! دامنه‌های شما به زودی منتقل می‌شوند.")
    clearCart()
    router.push("/")
  }

  if (items.length === 0) {
    router.push("/cart")
    return null
  }

  const subtotal = getTotalPrice()
  const fee = subtotal * 0.03
  const total = subtotal + fee

  return (
    <main className="relative min-h-screen overflow-hidden">
      <SpaceBackground />
      <Header />

      <div className="relative z-10 container mx-auto px-4 pt-32 pb-20">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black mb-8">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">تکمیل خرید</span>
          </h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Payment Form */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="p-6 bg-card/50 backdrop-blur-sm">
                <h2 className="text-2xl font-black mb-6">روش پرداخت</h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <button
                    onClick={() => setPaymentMethod("wallet")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === "wallet"
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Wallet className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-sm font-bold">کیف پول Web3</div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod("card")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === "card"
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <CreditCard className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-sm font-bold">کارت بانکی</div>
                  </button>

                  <button
                    onClick={() => setPaymentMethod("crypto")}
                    className={`p-4 rounded-xl border-2 transition-all ${
                      paymentMethod === "crypto"
                        ? "border-primary bg-primary/10"
                        : "border-border hover:border-primary/50"
                    }`}
                  >
                    <Bitcoin className="h-8 w-8 mx-auto mb-2 text-primary" />
                    <div className="text-sm font-bold">ارز دیجیتال</div>
                  </button>
                </div>

                {paymentMethod === "wallet" && (
                  <div className="space-y-4">
                    <div className="p-4 bg-primary/10 border border-primary/30 rounded-xl">
                      <p className="text-sm font-semibold text-center">برای پرداخت، کیف پول Web3 خود را متصل کنید</p>
                    </div>
                    <Button className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 font-bold">
                      <Wallet className="ml-2 h-5 w-5" />
                      اتصال کیف پول
                    </Button>
                  </div>
                )}

                {paymentMethod === "card" && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cardNumber" className="font-bold">
                        شماره کارت
                      </Label>
                      <Input id="cardNumber" placeholder="0000 0000 0000 0000" className="mt-2 font-medium" dir="ltr" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="expiry" className="font-bold">
                          تاریخ انقضا
                        </Label>
                        <Input id="expiry" placeholder="MM/YY" className="mt-2 font-medium" dir="ltr" />
                      </div>
                      <div>
                        <Label htmlFor="cvv" className="font-bold">
                          CVV
                        </Label>
                        <Input id="cvv" placeholder="123" className="mt-2 font-medium" dir="ltr" />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === "crypto" && (
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="cryptoAddress" className="font-bold">
                        آدرس کیف پول
                      </Label>
                      <Input id="cryptoAddress" placeholder="0x..." className="mt-2 font-mono font-medium" dir="ltr" />
                    </div>
                    <div className="p-4 bg-accent/10 border border-accent/30 rounded-xl">
                      <p className="text-sm font-semibold">
                        مبلغ را به آدرس زیر ارسال کنید:
                        <br />
                        <code className="text-xs bg-background px-2 py-1 rounded mt-2 inline-block">
                          0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb
                        </code>
                      </p>
                    </div>
                  </div>
                )}
              </Card>

              <Card className="p-6 bg-card/50 backdrop-blur-sm">
                <h2 className="text-2xl font-black mb-6">اطلاعات تماس</h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="email" className="font-bold">
                      ایمیل
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="example@email.com"
                      className="mt-2 font-medium"
                      dir="ltr"
                    />
                  </div>
                  <div>
                    <Label htmlFor="walletAddress" className="font-bold">
                      آدرس کیف پول (برای دریافت دامنه)
                    </Label>
                    <Input id="walletAddress" placeholder="0x..." className="mt-2 font-mono font-medium" dir="ltr" />
                  </div>
                </div>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <Card className="p-6 bg-card/50 backdrop-blur-sm sticky top-24">
                <h2 className="text-2xl font-black mb-6">خلاصه سفارش</h2>

                <div className="space-y-4 mb-6">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between items-start pb-4 border-b border-border">
                      <div>
                        <div className="font-bold">{item.name}</div>
                        <div className="text-sm text-muted-foreground font-medium">{item.category}</div>
                      </div>
                      <div className="text-left">
                        <div className="font-bold text-primary">{convertToRials(item.priceUSD)} ریال</div>
                        <div className="text-xs text-muted-foreground">{item.price}</div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="space-y-3 mb-6 pt-4 border-t-2 border-border">
                  <div className="flex justify-between font-semibold">
                    <span>جمع جزء:</span>
                    <span>{convertToRials(subtotal)} ریال</span>
                  </div>
                  <div className="flex justify-between font-semibold">
                    <span>کارمزد (۳٪):</span>
                    <span>{convertToRials(fee)} ریال</span>
                  </div>
                  <div className="flex justify-between text-xl font-black pt-3 border-t border-border">
                    <span>مجموع:</span>
                    <span className="text-primary">{convertToRials(total)} ریال</span>
                  </div>
                </div>

                <Button
                  size="lg"
                  className="w-full bg-gradient-to-r from-primary to-secondary hover:opacity-90 font-black"
                  onClick={handlePurchase}
                >
                  تکمیل خرید
                </Button>

                <p className="text-xs text-muted-foreground text-center mt-4 font-medium">
                  با تکمیل خرید، شما با قوانین و مقررات موافقت می‌کنید
                </p>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
