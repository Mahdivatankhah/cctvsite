import { type PortfolioCategory, type InsertPortfolioCategory, type Manager, type InsertManager, type Employee, type InsertEmployee } from "@shared/schema";

export interface IStorage {
  getAllPortfolioCategories(): Promise<PortfolioCategory[]>;
  getPortfolioCategoryById(id: number): Promise<PortfolioCategory | undefined>;
  createPortfolioCategory(category: InsertPortfolioCategory): Promise<PortfolioCategory>;
  updatePortfolioCategory(id: number, category: InsertPortfolioCategory): Promise<PortfolioCategory | undefined>;
  deletePortfolioCategory(id: number): Promise<boolean>;

  getManager(): Promise<Manager | undefined>;
  createOrUpdateManager(manager: InsertManager): Promise<Manager>;

  getAllEmployees(): Promise<Employee[]>;
  getEmployeeById(id: number): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: number, employee: InsertEmployee): Promise<Employee | undefined>;
  deleteEmployee(id: number): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private portfolioCategories: Map<number, PortfolioCategory>;
  private manager: Manager | undefined;
  private employees: Map<number, Employee>;
  private portfolioCategoryIdCounter: number;
  private employeeIdCounter: number;

  constructor() {
    this.portfolioCategories = new Map();
    this.employees = new Map();
    this.portfolioCategoryIdCounter = 1;
    this.employeeIdCounter = 1;

    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    const defaultCategories: InsertPortfolioCategory[] = [
      {
        name: "دوربین‌های مداربسته",
        description: "نصب و راه‌اندازی سیستم‌های نظارتی پیشرفته با کیفیت تصویر HD و 4K",
        image: "/assets/generated_images/CCTV_camera_product_showcase_6cd90d5b.png",
      },
      {
        name: "تجهیزات شبکه",
        description: "طراحی و پیاده‌سازی زیرساخت‌های شبکه سازمانی با تجهیزات برتر",
        image: "/assets/generated_images/Network_equipment_portfolio_0b4d4576.png",
      },
      {
        name: "سیستم کنترل تردد",
        description: "راهکارهای هوشمند کنترل دسترسی و تردد با فناوری‌های روز",
        image: "/assets/generated_images/Access_control_system_d34b514f.png",
      },
    ];

    defaultCategories.forEach(cat => {
      const id = this.portfolioCategoryIdCounter++;
      this.portfolioCategories.set(id, { id, ...cat });
    });

    this.manager = {
      id: 1,
      name: "محمد رضایی",
      description: "مدیر فنی و بنیان‌گذار شرکت با بیش از 15 سال تجربه در زمینه سیستم‌های امنیتی و شبکه. تخصص در طراحی و پیاده‌سازی پروژه‌های بزرگ سازمانی و صنعتی.",
      image: "/assets/generated_images/Professional_manager_headshot_7b74ac19.png",
    };

    const defaultEmployees: InsertEmployee[] = [
      {
        name: "علی احمدی",
        description: "متخصص شبکه و امنیت",
        image: "/assets/generated_images/IT_professional_headshot_1_0fbbc39a.png",
      },
      {
        name: "فاطمه کریمی",
        description: "مهندس طراحی شبکه",
        image: "/assets/generated_images/Network_engineer_headshot_a0774f78.png",
      },
      {
        name: "حسین موسوی",
        description: "تکنسین نصب و راه‌اندازی",
        image: "/assets/generated_images/Security_technician_headshot_4e85c164.png",
      },
    ];

    defaultEmployees.forEach(emp => {
      const id = this.employeeIdCounter++;
      this.employees.set(id, { id, ...emp });
    });
  }

  async getAllPortfolioCategories(): Promise<PortfolioCategory[]> {
    return Array.from(this.portfolioCategories.values());
  }

  async getPortfolioCategoryById(id: number): Promise<PortfolioCategory | undefined> {
    return this.portfolioCategories.get(id);
  }

  async createPortfolioCategory(category: InsertPortfolioCategory): Promise<PortfolioCategory> {
    const id = this.portfolioCategoryIdCounter++;
    const newCategory: PortfolioCategory = { id, ...category };
    this.portfolioCategories.set(id, newCategory);
    return newCategory;
  }

  async updatePortfolioCategory(id: number, category: InsertPortfolioCategory): Promise<PortfolioCategory | undefined> {
    const existing = this.portfolioCategories.get(id);
    if (!existing) return undefined;
    
    const updated: PortfolioCategory = { id, ...category };
    this.portfolioCategories.set(id, updated);
    return updated;
  }

  async deletePortfolioCategory(id: number): Promise<boolean> {
    return this.portfolioCategories.delete(id);
  }

  async getManager(): Promise<Manager | undefined> {
    return this.manager;
  }

  async createOrUpdateManager(managerData: InsertManager): Promise<Manager> {
    this.manager = { id: 1, ...managerData };
    return this.manager;
  }

  async getAllEmployees(): Promise<Employee[]> {
    return Array.from(this.employees.values());
  }

  async getEmployeeById(id: number): Promise<Employee | undefined> {
    return this.employees.get(id);
  }

  async createEmployee(employee: InsertEmployee): Promise<Employee> {
    const id = this.employeeIdCounter++;
    const newEmployee: Employee = { id, ...employee };
    this.employees.set(id, newEmployee);
    return newEmployee;
  }

  async updateEmployee(id: number, employee: InsertEmployee): Promise<Employee | undefined> {
    const existing = this.employees.get(id);
    if (!existing) return undefined;
    
    const updated: Employee = { id, ...employee };
    this.employees.set(id, updated);
    return updated;
  }

  async deleteEmployee(id: number): Promise<boolean> {
    return this.employees.delete(id);
  }
}

export const storage = new MemStorage();
