class Mobile {
  private price: number = 0;

  public setPrice(price: number): void {
    if (price >= 0) this.price = price;
  }

  public getPrice(): number {
    return this.price;
  }
}

const mobile = new Mobile();
mobile.setPrice(45000);
console.log(`Mobile price: ${mobile.getPrice()}`);
export {};