class Payment {
  public pay(): void { console.log("Payment is being processed"); }
}
class CashPayment extends Payment {
  public override pay(): void { console.log("Paid using cash"); }
}
class CardPayment extends Payment {
  public override pay(): void { console.log("Paid using card"); }
}
class OnlinePayment extends Payment {
  public override pay(): void { console.log("Paid online"); }
}

new CashPayment().pay();
new CardPayment().pay();
new OnlinePayment().pay();
export {};