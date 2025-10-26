import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { type PortfolioCategory } from "@shared/schema";
interface PortfolioSectionProps {
  categories: PortfolioCategory[];
  isLoading: boolean;
}

const defaultCategories = [
  {
    id: 1,
    name: "دوربین‌های مداربسته",
    description: "نصب و راه‌اندازی سیستم‌های نظارتی پیشرفته با کیفیت تصویر HD و 4K",
    image: "/assets/generated_images/CCTV_camera_product_showcase_6cd90d5b.png",
  },
  {
    id: 2,
    name: "تجهیزات شبکه",
    description: "طراحی و پیاده‌سازی زیرساخت‌های شبکه سازمانی با تجهیزات برتر",
    image: "/assets/generated_images/Network_equipment_portfolio_0b4d4576.png",
  },
  {
    id: 3,
    name: "سیستم کنترل تردد",
    description: "راهکارهای هوشمند کنترل دسترسی و تردد با فناوری‌های روز",
    image: "/assets/generated_images/Access_control_system_d34b514f.png",
  },
];

export function PortfolioSection({ categories, isLoading }: PortfolioSectionProps) {
  const displayCategories = categories.length > 0 ? categories : defaultCategories;

  return (
    <section id="portfolio" className="py-12 sm:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            خدمات و محصولات ما
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            ارائه راهکارهای جامع امنیتی و شبکه با استفاده از جدیدترین تکنولوژی‌ها
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading ? (
            <>
              {[1, 2, 3].map((i) => (
                <Card key={i} className="overflow-hidden">
                  <Skeleton className="w-full h-60" />
                  <div className="p-6 space-y-3">
                    <Skeleton className="h-6 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                </Card>
              ))}
            </>
          ) : (
            displayCategories.map((category, index) => (
              <Card
                key={category.id || index}
                className="overflow-hidden group hover-elevate transition-all duration-300 hover:shadow-lg"
                data-testid={`card-portfolio-${category.id || index}`}
              >
                <div className="relative h-60 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-card-foreground mb-2" data-testid={`text-portfolio-title-${category.id || index}`}>
                    {category.name}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed" data-testid={`text-portfolio-description-${category.id || index}`}>
                    {category.description}
                  </p>
                </div>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
