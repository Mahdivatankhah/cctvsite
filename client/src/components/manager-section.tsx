import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { type Manager } from "@shared/schema";
interface ManagerSectionProps {
  manager?: Manager;
  isLoading: boolean;
}

const defaultManager = {
  id: 1,
  name: "محمد رضایی",
  description: "مدیر فنی و بنیان‌گذار شرکت با بیش از 15 سال تجربه در زمینه سیستم‌های امنیتی و شبکه. تخصص در طراحی و پیاده‌سازی پروژه‌های بزرگ سازمانی و صنعتی.",
  image: "/assets/generated_images/Professional_manager_headshot_7b74ac19.png",
};

export function ManagerSection({ manager, isLoading }: ManagerSectionProps) {
  const displayManager = manager || defaultManager;

  return (
    <section id="manager" className="py-12 sm:py-16 lg:py-20 bg-muted/30">
      <div className="max-w-5xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            معرفی مدیریت
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto"></div>
        </div>

        {isLoading ? (
          <Card className="p-8">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <Skeleton className="w-44 h-44 rounded-full flex-shrink-0" />
              <div className="flex-1 space-y-4 w-full">
                <Skeleton className="h-8 w-2/3 mx-auto md:mx-0" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
              </div>
            </div>
          </Card>
        ) : (
          <Card className="p-6 sm:p-8 lg:p-10 hover-elevate transition-all duration-300" data-testid="card-manager">
            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0 group">
                <Avatar className="w-44 h-44 border-4 border-primary/20 shadow-xl transition-transform duration-300 group-hover:scale-105">
                  <AvatarImage src={displayManager.image} alt={displayManager.name} />
                  <AvatarFallback className="text-4xl font-bold">
                    {displayManager.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
              </div>
              <div className="flex-1 text-center md:text-right">
                <h3 className="text-2xl sm:text-3xl font-bold text-primary mb-2" data-testid="text-manager-name">
                  {displayManager.name}
                </h3>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl" data-testid="text-manager-description">
                  {displayManager.description}
                </p>
              </div>
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}
