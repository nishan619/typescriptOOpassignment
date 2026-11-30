class Person {
  constructor(public name: string, public age: number) {}
}

class Student extends Person {
  constructor(name: string, age: number, public studentId: number) {
    super(name, age);
  }

  public display(): void {
    console.log(`${this.name}, ${this.age}, ID: ${this.studentId}`);
  }
}

new Student("Samir", 21, 101).display();
export {};