interface Vehicle {
  brand: string;
  speed: number;
  start(): void;
}

class Car implements Vehicle {
  constructor(public brand: string, public speed: number) {}
  public start(): void { console.log(`${this.brand} car started at ${this.speed} km/h`); }
}

new Car("Toyota", 100).start();
export {};