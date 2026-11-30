class Animal {
  constructor(public name: string) {}

  public eat(): void {
    console.log(`${this.name} is eating`);
  }
}

class Dog extends Animal {
  public bark(): void {
    console.log(`${this.name} says Woof!`);
  }
}

const dog = new Dog("Buddy");
dog.eat();
dog.bark();
export {};