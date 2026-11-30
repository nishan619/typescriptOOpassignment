abstract class Vehicle {
  public abstract start(): void;
  public stop(): void { console.log("Vehicle stopped"); }
}

class Car extends Vehicle {
  public start(): void { console.log("Car started"); }
}

const car = new Car();
car.start();
car.stop();
export {};