import { Shield, Zap, Globe, Lock, Wallet, MessageSquare, BarChart3, Rocket, DollarSign, Users } from "lucide-react"

const features = [
  {
    icon: DollarSign,
    title: "کارمزد فقط ۳٪",
    description: "کمترین کارمزد بازار با قیمت‌های شفاف و بدون هزینه پنهان",
  },
  {
    icon: Zap,
    title: "معاملات فوری",
    description: "انتقال دامنه در چند ثانیه، نه چند روز یا هفته",
  },
  {
    icon: MessageSquare,
    title: "ارتباط مستقیم",
    description: "مذاکره مستقیم با خریداران بدون واسطه و کارگزار",
  },
  {
    icon: BarChart3,
    title: "مدیریت گروهی",
    description: "مدیریت چندین دامنه به صورت همزمان با ابزارهای حرفه‌ای",
  },
  {
    icon: Wallet,
    title: "پرداخت با کریپتو",
    description: "دریافت و ارسال پرداخت با ارزهای دیجیتال محبوب",
  },
  {
    icon: Shield,
    title: "امنیت بلاکچین",
    description: "دامنه‌های شما با تکنولوژی بلاکچین محافظت می‌شوند",
  },
  {
    icon: Globe,
    title: "لیست در همه جا",
    description: "دامنه شما در تمام مارکت‌پلیس‌های بزرگ نمایش داده می‌شود",
  },
  {
    icon: Lock,
    title: "مالکیت دائمی",
    description: "دامنه شما برای همیشه متعلق به شماست، بدون محدودیت",
  },
  {
    icon: Users,
    title: "بدون نیاز به تجربه Web3",
    description: "رابط کاربری ساده و آسان، حتی برای مبتدی‌ها",
  },
  {
    icon: Rocket,
    title: "راه‌اندازی TLD سفارشی",
    description: "پسوند دامنه اختصاصی برای کامیونیتی خود بسازید",
  },
]

export function Features() {
  return (
    <section className="container mx-auto px-4 py-20" id="features">
      <div className="text-center mb-16 space-y-4">
        <h2 className="text-4xl md:text-5xl font-black">
          چرا{" "}
          <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-shimmer">
            Web3Domains
          </span>
          ؟
        </h2>
        <p className="text-muted-foreground text-xl font-semibold">بهترین پلتفرم برای خرید و فروش دامنه‌های Web3</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        {features.map((feature, index) => {
          const Icon = feature.icon
          return (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl bg-card/50 backdrop-blur-sm border border-border hover:border-primary transition-all duration-300 hover:scale-105"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="relative space-y-4 text-center">
                <div className="inline-flex p-4 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/30 group-hover:scale-110 transition-transform">
                  <Icon className="h-8 w-8 text-primary" />
                </div>

                <h3 className="text-lg font-black text-foreground">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed font-medium">{feature.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
