import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Phone, Mail, MapPin } from "lucide-react";
import { SiInstagram, SiTelegram, SiLinkedin } from "react-icons/si";

export function ContactSection() {
  return (
    <section id="contact" className="py-12 sm:py-20 lg:py-24 bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            تماس با ما
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            برای مشاوره رایگان و دریافت خدمات با ما در ارتباط باشید
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          <Card className="p-6 text-center hover-elevate transition-all duration-300" data-testid="card-contact-phone">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Phone className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-card-foreground mb-2">تلفن تماس</h3>
            <a href="tel:+989123456789" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-phone">
              ۰۹۱۲-۳۴۵-۶۷۸۹
            </a>
          </Card>

          <Card className="p-6 text-center hover-elevate transition-all duration-300" data-testid="card-contact-email">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <Mail className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-card-foreground mb-2">ایمیل</h3>
            <a href="mailto:info@cctv.roozdar.com" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-email">
              info@cctv.roozdar.com
            </a>
          </Card>

          <Card className="p-6 text-center hover-elevate transition-all duration-300" data-testid="card-contact-address">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
              <MapPin className="h-8 w-8 text-primary" />
            </div>
            <h3 className="text-lg font-bold text-card-foreground mb-2">آدرس</h3>
            <p className="text-muted-foreground">
              تهران، خیابان انقلاب
            </p>
          </Card>
        </div>

        <div className="text-center">
          <Button
            size="lg"
            asChild
            className="min-w-[250px]"
            data-testid="button-call-main"
          >
            <a href="tel:+989123456789">
              <Phone className="h-5 w-5 ml-2" />
              تماس فوری برای مشاوره
            </a>
          </Button>
          
          <div className="flex items-center justify-center gap-4 mt-8">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-card hover-elevate active-elevate-2 transition-all duration-300"
              data-testid="link-instagram"
              aria-label="Instagram"
            >
              <SiInstagram className="h-5 w-5 text-muted-foreground" />
            </a>
            <a
              href="https://t.me/cctvroozdar"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-card hover-elevate active-elevate-2 transition-all duration-300"
              data-testid="link-telegram"
              aria-label="Telegram"
            >
              <SiTelegram className="h-5 w-5 text-muted-foreground" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-card hover-elevate active-elevate-2 transition-all duration-300"
              data-testid="link-linkedin"
              aria-label="LinkedIn"
            >
              <SiLinkedin className="h-5 w-5 text-muted-foreground" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
