import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingCallButton() {
  return (
    <a href="tel:+989123456789" className="fixed bottom-6 left-6 z-50 group" data-testid="button-floating-call">
      <Button
        size="lg"
        className="rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 group-hover:scale-110 bg-destructive hover:bg-destructive/90 text-destructive-foreground min-w-[140px]"
      >
        <Phone className="h-5 w-5 ml-2 animate-pulse" />
        <span className="font-bold">تماس فوری</span>
      </Button>
    </a>
  );
}
