class Vehicle {
  public move(): void { console.log("Vehicle is moving"); }
}
class Car extends Vehicle {
  public override move(): void { console.log("Car drives on the road"); }
}
class Bike extends Vehicle {
  public override move(): void { console.log("Bike rides on the road"); }
}
class Airplane extends Vehicle {
  public override move(): void { console.log("Airplane flies in the sky"); }
}

new Car().move();
new Bike().move();
new Airplane().move();
export {};