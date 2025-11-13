"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search } from "lucide-react"

interface DomainSearchProps {
  onSearch?: (query: string) => void
}

export function DomainSearch({ onSearch }: DomainSearchProps) {
  const [domain, setDomain] = useState("")

  const handleSearch = () => {
    if (domain.trim() && onSearch) {
      onSearch(domain.trim())
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSearch()
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="relative group">
        <div className="absolute -inset-1 bg-gradient-to-r from-primary via-secondary to-accent rounded-2xl blur opacity-75 group-hover:opacity-100 transition duration-1000"></div>
        <div className="relative flex gap-2 bg-card p-2 rounded-2xl border border-border">
          <Input
            type="text"
            placeholder="نام دامنه خود را جستجو کنید..."
            value={domain}
            onChange={(e) => setDomain(e.target.value)}
            onKeyPress={handleKeyPress}
            className="flex-1 bg-background border-0 text-lg h-14 text-right font-medium"
            dir="rtl"
          />
          <Button
            size="lg"
            className="bg-gradient-to-r from-primary to-secondary hover:opacity-90 h-14 px-8 font-bold"
            onClick={handleSearch}
          >
            <Search className="ml-2 h-5 w-5" />
            جستجو
          </Button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 justify-center mt-6">
        {[".eth", ".crypto", ".nft", ".dao", ".web3"].map((ext) => (
          <button
            key={ext}
            className="px-4 py-2 rounded-full bg-muted hover:bg-primary/20 border border-border hover:border-primary transition-all font-semibold"
            onClick={() => setDomain(domain.split(".")[0] + ext)}
          >
            {ext}
          </button>
        ))}
      </div>
    </div>
  )
}
