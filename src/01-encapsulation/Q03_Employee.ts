class Employee {
  private name: string;
  private salary: number;

  constructor(name: string, salary: number) {
    this.name = name;
    this.salary = salary;
  }

  public setSalary(salary: number): void {
    if (salary >= 0) this.salary = salary;
  }

  public getSalary(): number {
    return this.salary;
  }
}

const employee = new Employee("Samir", 30000);
employee.setSalary(35000);
console.log(`Salary: ${employee.getSalary()}`);
export {};