class Animal {
  public makeSound(): void {
    console.log("Animal makes a sound");
  }
}

class Dog extends Animal {
  public override makeSound(): void {
    console.log("Dog says Woof!");
  }
}

class Cat extends Animal {
  public override makeSound(): void {
    console.log("Cat says Meow!");
  }
}

new Dog().makeSound();
new Cat().makeSound();
export {};