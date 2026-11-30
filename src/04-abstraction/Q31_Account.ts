abstract class Account {
  constructor(protected balance: number) {}
  public abstract calculateInterest(): number;
}

class SavingsAccount extends Account {
  public calculateInterest(): number { return this.balance * 0.04; }
}
class FixedDepositAccount extends Account {
  public calculateInterest(): number { return this.balance * 0.07; }
}

console.log(`Savings interest: ${new SavingsAccount(10000).calculateInterest()}`);
console.log(`Fixed deposit interest: ${new FixedDepositAccount(10000).calculateInterest()}`);
export {};