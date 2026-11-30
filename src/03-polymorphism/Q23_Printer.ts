class Printer {
  public print(): void { console.log("Printing document"); }
}
class ColorPrinter extends Printer {
  public override print(): void { console.log("Printing in color"); }
}
class BlackAndWhitePrinter extends Printer {
  public override print(): void { console.log("Printing in black and white"); }
}

new ColorPrinter().print();
new BlackAndWhitePrinter().print();
export {};