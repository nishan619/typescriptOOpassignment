class BankAccount {
  private balance: number = 0;

  public deposit(amount: number): void {
    if (amount > 0) this.balance += amount;
  }

  public withdraw(amount: number): void {
    if (amount > 0 && amount <= this.balance) this.balance -= amount;
    else console.log("Invalid withdrawal");
  }

  public displayBalance(): void {
    console.log(`Final balance: ${this.balance}`);
  }
}

const account = new BankAccount();
account.deposit(5000);
account.withdraw(1500);
account.displayBalance();
export {};