interface Device {
  brand: string;
  model: string;
  turnOn(): void;
}

class Laptop implements Device {
  constructor(public brand: string, public model: string) {}
  public turnOn(): void { console.log(`${this.brand} ${this.model} laptop turned on`); }
}
class Mobile implements Device {
  constructor(public brand: string, public model: string) {}
  public turnOn(): void { console.log(`${this.brand} ${this.model} mobile turned on`); }
}

new Laptop("Lenovo", "ThinkPad").turnOn();
new Mobile("Samsung", "Galaxy").turnOn();
export {};