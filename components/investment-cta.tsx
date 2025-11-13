"use client"

import { Button } from "@/components/ui/button"
import { TrendingUp, Sparkles, AlertCircle } from "lucide-react"
import { useState } from "react"

export function InvestmentCTA() {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <section className="container mx-auto px-4 py-16" id="investment">
      <div
        className="relative group cursor-pointer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Animated border glow */}
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-accent to-secondary rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-500 animate-pulse"></div>

        <div className="relative bg-gradient-to-br from-card via-card to-card/50 backdrop-blur-xl rounded-3xl border-2 border-primary/30 p-8 md:p-12 overflow-hidden">
          {/* Background pattern */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0 bg-gradient-to-r from-primary/20 via-transparent to-secondary/20"></div>
          </div>

          <div className="relative z-10 text-center space-y-6">
            {/* Icon with pulse animation */}
            <div className="inline-flex items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-primary/30 rounded-full blur-xl animate-pulse"></div>
                <div className="relative bg-gradient-to-br from-primary to-secondary p-4 rounded-2xl">
                  <TrendingUp className="h-12 w-12 text-primary-foreground" />
                </div>
                <AlertCircle className="absolute -top-2 -left-2 h-8 w-8 text-accent animate-bounce" />
              </div>
            </div>

            {/* Main heading */}
            <h2 className="text-3xl md:text-5xl font-black text-balance leading-tight">
              <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-shimmer">
                آینده سرمایه‌گذاری دیجیتال
              </span>
              <br />
              <span className="text-foreground">در دامنه‌های Web3</span>
            </h2>

            {/* Description */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-medium">
              دامنه‌های Web3 نه تنها یک آدرس اینترنتی، بلکه یک دارایی دیجیتال با ارزش هستند. با سرمایه‌گذاری امروز، مالک
              بخشی از آینده اینترنت غیرمتمرکز شوید.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto pt-6">
              <div className="bg-background/50 backdrop-blur-sm rounded-2xl p-6 border border-border">
                <div className="text-3xl font-black text-primary mb-2">+۲۵۰٪</div>
                <div className="text-sm text-muted-foreground font-semibold">رشد ارزش سالانه</div>
              </div>
              <div className="bg-background/50 backdrop-blur-sm rounded-2xl p-6 border border-border">
                <div className="text-3xl font-black text-secondary mb-2">۵M+</div>
                <div className="text-sm text-muted-foreground font-semibold">دامنه ثبت شده</div>
              </div>
              <div className="bg-background/50 backdrop-blur-sm rounded-2xl p-6 border border-border">
                <div className="text-3xl font-black text-accent mb-2">$۲B+</div>
                <div className="text-sm text-muted-foreground font-semibold">حجم معاملات</div>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <Button
                size="lg"
                className="bg-gradient-to-r from-primary via-accent to-secondary hover:opacity-90 text-lg px-8 py-6 font-black group"
              >
                <Sparkles className="ml-2 h-5 w-5 group-hover:rotate-12 transition-transform" />
                شروع سرمایه‌گذاری هوشمند
                <AlertCircle className="mr-2 h-5 w-5 animate-pulse" />
              </Button>
            </div>

            {/* Hover message */}
            {isHovered && (
              <p className="text-sm text-primary font-bold animate-slide-up">💎 فرصت‌های محدود برای دامنه‌های پریمیوم!</p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
