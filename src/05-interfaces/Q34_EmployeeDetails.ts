interface EmployeeDetails {
  id: number;
  name: string;
  salary: number;
}

class Employee implements EmployeeDetails {
  constructor(public id: number, public name: string, public salary: number) {}
}

const employee = new Employee(1, "Samir", 35000);
console.log(employee);
export {};