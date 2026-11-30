interface Animal {
  makeSound(): void;
}

class Dog implements Animal {
  public makeSound(): void { console.log("Woof!"); }
}
class Cat implements Animal {
  public makeSound(): void { console.log("Meow!"); }
}

new Dog().makeSound();
new Cat().makeSound();
export {};