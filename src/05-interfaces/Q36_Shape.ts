interface Shape {
  calculateArea(): number;
}

class Rectangle implements Shape {
  constructor(private length: number, private width: number) {}
  public calculateArea(): number { return this.length * this.width; }
}

console.log(`Rectangle area: ${new Rectangle(10, 5).calculateArea()}`);
export {};