class Employee {
  public calculateSalary(): number { return 0; }
}
class FullTimeEmployee extends Employee {
  constructor(private monthlySalary: number) { super(); }
  public override calculateSalary(): number { return this.monthlySalary; }
}
class PartTimeEmployee extends Employee {
  constructor(private hours: number, private hourlyRate: number) { super(); }
  public override calculateSalary(): number { return this.hours * this.hourlyRate; }
}

console.log(`Full-time salary: ${new FullTimeEmployee(40000).calculateSalary()}`);
console.log(`Part-time salary: ${new PartTimeEmployee(80, 500).calculateSalary()}`);
export {};