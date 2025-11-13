"use client"

import { Button } from "@/components/ui/button"
import { Wallet, Moon, Sun, ShoppingCart, Menu } from "lucide-react"
import { useTheme } from "next-themes"
import Link from "next/link"
import { useCart } from "@/hooks/use-cart"
import { Logo } from "./logo"
import { useState } from "react"

export function Header() {
  const { theme, setTheme } = useTheme()
  const { items } = useCart()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 backdrop-blur-xl bg-background/80">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="hover:opacity-80 transition-opacity">
          <Logo />
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          <Link href="/#domains" className="text-foreground hover:text-primary transition-colors font-semibold">
            دامنه‌ها
          </Link>
          <Link href="/#features" className="text-foreground hover:text-primary transition-colors font-semibold">
            ویژگی‌ها
          </Link>
          <Link href="/#investment" className="text-foreground hover:text-primary transition-colors font-semibold">
            آینده سرمایه‌گذاری
          </Link>
          <Link href="/about" className="text-foreground hover:text-primary transition-colors font-semibold">
            درباره ما
          </Link>
        </nav>

        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="rounded-full"
          >
            <Sun className="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
            <Moon className="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
            <span className="sr-only">تغییر تم</span>
          </Button>

          <Link href="/cart">
            <Button variant="ghost" size="icon" className="rounded-full relative">
              <ShoppingCart className="h-5 w-5" />
              {items.length > 0 && (
                <span className="absolute -top-1 -left-1 bg-primary text-primary-foreground text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
                  {items.length}
                </span>
              )}
            </Button>
          </Link>

          <Button className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 transition-opacity font-semibold">
            <Wallet className="ml-2 h-4 w-4" />
            اتصال کیف پول
          </Button>

          <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/50 bg-background/95 backdrop-blur-xl">
          <nav className="container mx-auto px-4 py-4 flex flex-col gap-3">
            <Link
              href="/#domains"
              className="text-foreground hover:text-primary transition-colors font-semibold py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              دامنه‌ها
            </Link>
            <Link
              href="/#features"
              className="text-foreground hover:text-primary transition-colors font-semibold py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              ویژگی‌ها
            </Link>
            <Link
              href="/#investment"
              className="text-foreground hover:text-primary transition-colors font-semibold py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              آینده سرمایه‌گذاری
            </Link>
            <Link
              href="/about"
              className="text-foreground hover:text-primary transition-colors font-semibold py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              درباره ما
            </Link>
          </nav>
        </div>
      )}
    </header>
  )
}
