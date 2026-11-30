abstract class Payment {
  public abstract processPayment(amount: number): void;
}

class CashPayment extends Payment {
  public processPayment(amount: number): void {
    console.log(`Cash payment of Rs. ${amount} received`);
  }
}
class CardPayment extends Payment {
  public processPayment(amount: number): void {
    console.log(`Card payment of Rs. ${amount} processed`);
  }
}

new CashPayment().processPayment(1000);
new CardPayment().processPayment(2000);
export {};