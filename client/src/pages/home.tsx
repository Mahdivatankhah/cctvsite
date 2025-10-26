import { useQuery } from "@tanstack/react-query";
import { type PortfolioCategory, type Manager, type Employee } from "@shared/schema";
import { Hero } from "@/components/hero";
import { PortfolioSection } from "@/components/portfolio-section";
import { ManagerSection } from "@/components/manager-section";
import { EmployeesSection } from "@/components/employees-section";
import { ContactSection } from "@/components/contact-section";

export default function Home() {
  const { data: portfolioCategories = [], isLoading: isLoadingPortfolio } = useQuery<PortfolioCategory[]>({
    queryKey: ["/api/portfolio"],
  });

  const { data: manager, isLoading: isLoadingManager } = useQuery<Manager>({
    queryKey: ["/api/manager"],
  });

  const { data: employees = [], isLoading: isLoadingEmployees } = useQuery<Employee[]>({
    queryKey: ["/api/employees"],
  });

  return (
    <div className="min-h-screen">
      <Hero portfolioCategories={portfolioCategories} />
      <PortfolioSection categories={portfolioCategories} isLoading={isLoadingPortfolio} />
      <ManagerSection manager={manager} isLoading={isLoadingManager} />
      <EmployeesSection employees={employees} isLoading={isLoadingEmployees} />
      <ContactSection />
    </div>
  );
}
