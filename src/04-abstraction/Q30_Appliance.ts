abstract class Appliance {
  public abstract operate(): void;
  public turnOff(): void { console.log("Appliance turned off"); }
}

class Fan extends Appliance {
  public operate(): void { console.log("Fan is rotating"); }
}
class WashingMachine extends Appliance {
  public operate(): void { console.log("Washing machine is washing clothes"); }
}

const fan = new Fan();
fan.operate();
fan.turnOff();
const machine = new WashingMachine();
machine.operate();
machine.turnOff();
export {};