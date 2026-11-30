interface Payment {
  pay(amount: number): void;
}

class CashPayment implements Payment {
  public pay(amount: number): void { console.log(`Paid Rs. ${amount} in cash`); }
}
class CardPayment implements Payment {
  public pay(amount: number): void { console.log(`Paid Rs. ${amount} by card`); }
}

new CashPayment().pay(500);
new CardPayment().pay(1500);
export {};