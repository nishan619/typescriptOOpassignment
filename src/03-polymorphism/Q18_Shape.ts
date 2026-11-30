class Shape {
  public calculateArea(): number {
    return 0;
  }
}

class Circle extends Shape {
  constructor(private radius: number) { super(); }
  public override calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

class Rectangle extends Shape {
  constructor(private length: number, private width: number) { super(); }
  public override calculateArea(): number {
    return this.length * this.width;
  }
}

console.log(`Circle area: ${new Circle(5).calculateArea().toFixed(2)}`);
console.log(`Rectangle area: ${new Rectangle(10, 4).calculateArea()}`);
export {};