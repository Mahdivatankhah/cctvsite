import { Shield } from "lucide-react";
import { SiInstagram, SiTelegram, SiLinkedin } from "react-icons/si";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const persianYear = currentYear - 621;

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-primary/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div className="text-center md:text-right">
            <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
              <Shield className="h-8 w-8 text-primary" />
              <h3 className="text-xl font-bold text-white">cctv.roozdar</h3>
            </div>
            <p className="text-sm leading-relaxed">
              ارائه‌دهنده راهکارهای جامع امنیتی و شبکه با بهره‌گیری از جدیدترین تکنولوژی‌های روز دنیا
            </p>
          </div>

          <div className="text-center">
            <h4 className="text-lg font-bold text-white mb-4">لینک‌های مفید</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#portfolio" className="hover:text-primary transition-colors" data-testid="link-footer-services">
                  خدمات ما
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-primary transition-colors" data-testid="link-footer-team">
                  تیم متخصصین
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-primary transition-colors" data-testid="link-footer-contact">
                  تماس با ما
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors" data-testid="link-footer-about">
                  درباره ما
                </a>
              </li>
            </ul>
          </div>

          <div className="text-center md:text-left">
            <h4 className="text-lg font-bold text-white mb-4">اطلاعات تماس</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="tel:+989123456789" className="hover:text-primary transition-colors" data-testid="link-footer-phone">
                  تلفن: ۰۹۱۲-۳۴۵-۶۷۸۹
                </a>
              </li>
              <li>
                <a href="mailto:info@cctv.roozdar.com" className="hover:text-primary transition-colors" data-testid="link-footer-email">
                  ایمیل: info@cctv.roozdar.com
                </a>
              </li>
              <li className="pt-2">
                آدرس: تهران، خیابان انقلاب
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-700 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-center">
            © {persianYear} cctv.roozdar - تمامی حقوق محفوظ است
          </p>
          
          <div className="flex items-center gap-4">
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="Instagram"
              data-testid="link-footer-instagram"
            >
              <SiInstagram className="h-5 w-5" />
            </a>
            <a
              href="https://t.me/cctvroozdar"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="Telegram"
              data-testid="link-footer-telegram"
            >
              <SiTelegram className="h-5 w-5" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
              aria-label="LinkedIn"
              data-testid="link-footer-linkedin"
            >
              <SiLinkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
