abstract class Shape {
  public abstract calculateArea(): number;
}

class Circle extends Shape {
  constructor(private radius: number) { super(); }
  public calculateArea(): number {
    return Math.PI * this.radius * this.radius;
  }
}

console.log(`Circle area: ${new Circle(5).calculateArea().toFixed(2)}`);
export {};