import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { type Employee } from "@shared/schema";
interface EmployeesSectionProps {
  employees: Employee[];
  isLoading: boolean;
}

const defaultEmployees = [
  {
    id: 1,
    name: "علی احمدی",
    description: "متخصص شبکه و امنیت",
    image: "/assets/generated_images/IT_professional_headshot_1_0fbbc39a.png",
  },
  {
    id: 2,
    name: "فاطمه کریمی",
    description: "مهندس طراحی شبکه",
    image: "/assets/generated_images/Network_engineer_headshot_a0774f78.png",
  },
  {
    id: 3,
    name: "حسین موسوی",
    description: "تکنسین نصب و راه‌اندازی",
    image: "/assets/generated_images/Security_technician_headshot_4e85c164.png",
  },
];

export function EmployeesSection({ employees, isLoading }: EmployeesSectionProps) {
  const displayEmployees = employees.length > 0 ? employees : defaultEmployees;

  return (
    <section id="team" className="py-12 sm:py-20 lg:py-24 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4">
            تیم متخصصین ما
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-4"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            همکاری با بهترین متخصصین در زمینه امنیت و شبکه
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {isLoading ? (
            <>
              {[1, 2, 3, 4].map((i) => (
                <Card key={i} className="p-6 text-center">
                  <Skeleton className="w-32 h-32 rounded-full mx-auto mb-4" />
                  <Skeleton className="h-6 w-3/4 mx-auto mb-2" />
                  <Skeleton className="h-4 w-full" />
                </Card>
              ))}
            </>
          ) : (
            displayEmployees.map((employee, index) => (
              <Card
                key={employee.id || index}
                className="p-6 text-center hover-elevate transition-all duration-300 group"
                data-testid={`card-employee-${employee.id || index}`}
              >
                <div className="mb-4">
                  <Avatar className="w-32 h-32 mx-auto border-4 border-primary/10 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:border-primary/30">
                    <AvatarImage src={employee.image} alt={employee.name} />
                    <AvatarFallback className="text-2xl font-bold">
                      {employee.name.charAt(0)}
                    </AvatarFallback>
                  </Avatar>
                </div>
                <h3 className="text-lg font-bold text-card-foreground mb-1" data-testid={`text-employee-name-${employee.id || index}`}>
                  {employee.name}
                </h3>
                <p className="text-sm text-muted-foreground" data-testid={`text-employee-description-${employee.id || index}`}>
                  {employee.description}
                </p>
              </Card>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
