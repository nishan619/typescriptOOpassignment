class Product {
  private stock: number;

  constructor(stock: number) {
    this.stock = Math.max(0, stock);
  }

  public addStock(quantity: number): void {
    if (quantity > 0) this.stock += quantity;
  }

  public sellProduct(quantity: number): void {
    if (quantity > 0 && quantity <= this.stock) this.stock -= quantity;
    else console.log("Not enough stock or invalid quantity");
  }

  public displayStock(): void {
    console.log(`Current stock: ${this.stock}`);
  }
}

const product = new Product(20);
product.addStock(10);
product.sellProduct(5);
product.displayStock();
export {};