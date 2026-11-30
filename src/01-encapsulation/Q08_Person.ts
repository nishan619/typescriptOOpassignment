class Person {
  private age: number = 1;

  public setAge(age: number): void {
    if (age >= 1 && age <= 100) this.age = age;
    else console.log("Age must be between 1 and 100");
  }

  public getAge(): number {
    return this.age;
  }
}

const person = new Person();
person.setAge(21);
console.log(`Age: ${person.getAge()}`);
export {};