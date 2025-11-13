import { SpaceBackground } from "@/components/space-background"
import { Shield, Zap, Globe, Users, Award, TrendingUp } from "lucide-react"

export default function AboutPage() {
  return (
    <div className="min-h-screen relative">
      <SpaceBackground />

      <div className="relative z-10 pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Hero Section */}
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-7xl font-black mb-6">
              <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent animate-shimmer bg-[length:200%_100%]">
                درباره META GATE
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-semibold">
              دروازه ورود به آینده اینترنت غیرمتمرکز
            </p>
          </div>

          {/* Mission Section */}
          <div className="max-w-4xl mx-auto mb-20">
            <div className="bg-card/50 backdrop-blur-sm border border-border rounded-3xl p-8 md:p-12">
              <h2 className="text-3xl md:text-4xl font-black mb-6 text-center">ماموریت ما</h2>
              <p className="text-lg text-muted-foreground leading-relaxed text-center font-semibold">
                META GATE با هدف دموکراتیزه کردن دسترسی به دامنه‌های Web3 و ایجاد پلی میان دنیای سنتی و آینده غیرمتمرکز
                اینترنت تاسیس شده است. ما معتقدیم که هر فردی باید بتواند هویت دیجیتال خود را در فضای Web3 داشته باشد و
                از مزایای مالکیت واقعی، امنیت کامل و آزادی دیجیتال بهره‌مند شود.
              </p>
            </div>
          </div>

          {/* Values Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
            {[
              {
                icon: Shield,
                title: "امنیت و اعتماد",
                description: "استفاده از بالاترین استانداردهای امنیتی برای حفاظت از دارایی‌های دیجیتال شما",
              },
              {
                icon: Zap,
                title: "سرعت و کارایی",
                description: "معاملات فوری و بدون واسطه با استفاده از تکنولوژی بلاکچین",
              },
              {
                icon: Globe,
                title: "دسترسی جهانی",
                description: "خرید و فروش دامنه‌های Web3 از هر نقطه دنیا بدون محدودیت",
              },
              {
                icon: Users,
                title: "جامعه محور",
                description: "ایجاد یک اکوسیستم قوی از کاربران و سرمایه‌گذاران Web3",
              },
              {
                icon: Award,
                title: "کیفیت برتر",
                description: "ارائه بهترین دامنه‌های پریمیوم با قیمت‌های رقابتی",
              },
              {
                icon: TrendingUp,
                title: "نوآوری مداوم",
                description: "همیشه در خط مقدم فناوری‌های نوین Web3 و بلاکچین",
              },
            ].map((value, index) => (
              <div
                key={value.title}
                className="group bg-card/50 backdrop-blur-sm border border-border rounded-2xl p-6 hover:border-primary transition-all duration-300 hover:scale-105"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="h-7 w-7 text-background" />
                </div>
                <h3 className="text-xl font-black mb-3">{value.title}</h3>
                <p className="text-muted-foreground leading-relaxed font-semibold">{value.description}</p>
              </div>
            ))}
          </div>

          {/* Stats Section */}
          <div className="bg-gradient-to-r from-primary/20 via-secondary/20 to-accent/20 rounded-3xl p-8 md:p-12 border border-primary/30">
            <h2 className="text-3xl md:text-4xl font-black mb-8 text-center">آمار META GATE</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: "50K+", label: "دامنه ثبت شده" },
                { value: "25K+", label: "کاربر فعال" },
                { value: "$100M+", label: "حجم معاملات" },
                { value: "150+", label: "کشور" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-4xl md:text-5xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-muted-foreground font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
