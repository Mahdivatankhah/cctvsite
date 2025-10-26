import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Shield, CheckCircle } from "lucide-react";
import { type PortfolioCategory } from "@shared/schema";

const defaultBackgrounds = [
  "/assets/generated_images/CCTV_control_room_hero_8c82963a.png",
  "/assets/generated_images/Network_equipment_installation_closeup_a4c07004.png",
  "/assets/generated_images/Commercial_building_with_security_cameras_e9fe91cf.png",
  "/assets/generated_images/Technician_installing_CCTV_system_dae3054a.png"
];

interface HeroProps {
  portfolioCategories: PortfolioCategory[];
}

export function Hero({ portfolioCategories }: HeroProps) {
  const [currentBg, setCurrentBg] = useState(0);
  
  const backgrounds = portfolioCategories.length > 0 
    ? portfolioCategories.map(cat => cat.image)
    : defaultBackgrounds;

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentBg((prev) => (prev + 1) % backgrounds.length);
    }, 7000);
    return () => clearInterval(interval);
  }, [backgrounds.length]);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        {backgrounds.map((bg, index) => (
          <div
            key={index}
            className="absolute inset-0 transition-opacity duration-1500 ease-in-out"
            style={{
              opacity: currentBg === index ? 1 : 0,
              backgroundImage: `url(${bg})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }}
          >
            <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-8 lg:px-12 text-center pt-16">
        <div className="inline-flex items-center gap-2 bg-primary/20 backdrop-blur-md px-4 py-2 rounded-full mb-6 border border-primary/30">
          <Shield className="h-5 w-5 text-primary" />
          <span className="text-sm font-medium text-white">
            راهکارهای امنیتی پیشرفته
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight">
          تجهیزات مداربسته و شبکه
          <span className="block text-primary mt-2">حرفه‌ای و تخصصی</span>
        </h1>

        <p className="text-lg sm:text-xl text-slate-200 mb-8 max-w-2xl mx-auto leading-relaxed">
          به فروشگاه آنلاین cctv.roozdar خوش آمدید - ارائه‌دهنده راهکارهای امنیتی و شبکه با بالاترین کیفیت
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
          <Button
            size="lg"
            onClick={() => scrollToSection("portfolio")}
            className="bg-primary hover:bg-primary/90 text-white backdrop-blur-md border border-primary/50 min-w-[200px]"
            data-testid="button-view-services"
          >
            مشاهده خدمات
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => scrollToSection("contact")}
            className="backdrop-blur-md bg-white/10 hover:bg-white/20 text-white border-white/30 min-w-[200px]"
            data-testid="button-contact-hero"
          >
            تماس با ما
          </Button>
        </div>

        <div className="flex flex-wrap gap-6 justify-center items-center text-sm text-slate-200">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            <span>بیش از 500 پروژه موفق</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            <span>پشتیبانی 24 ساعته</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-primary" />
            <span>گارانتی محصولات</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
