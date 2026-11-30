abstract class Employee {
  public abstract calculateSalary(): number;
}

class FullTimeEmployee extends Employee {
  constructor(private monthlySalary: number) { super(); }
  public calculateSalary(): number { return this.monthlySalary; }
}
class PartTimeEmployee extends Employee {
  constructor(private hours: number, private rate: number) { super(); }
  public calculateSalary(): number { return this.hours * this.rate; }
}

console.log(new FullTimeEmployee(40000).calculateSalary());
console.log(new PartTimeEmployee(60, 500).calculateSalary());
export {};