class Shape {
  public display(): void {
    console.log("This is a shape");
  }
}

class Circle extends Shape {}
class Square extends Shape {}

const circle = new Circle();
const square = new Square();
circle.display();
square.display();
export {};