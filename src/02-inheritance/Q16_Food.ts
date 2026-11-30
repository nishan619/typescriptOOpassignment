class Food {
  constructor(public name: string, public price: number) {}
}

class Pizza extends Food {
  constructor(name: string, price: number, public size: string) {
    super(name, price);
  }

  public display(): void {
    console.log(`${this.name}, Rs. ${this.price}, ${this.size}`);
  }
}

new Pizza("Cheese Pizza", 650, "Large").display();
export {};