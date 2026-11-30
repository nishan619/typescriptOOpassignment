class Account {
  constructor(public accountHolder: string) {}
}

class SavingsAccount extends Account {
  constructor(accountHolder: string, public interestRate: number) {
    super(accountHolder);
  }
}

class CurrentAccount extends Account {
  constructor(accountHolder: string, public overdraftLimit: number) {
    super(accountHolder);
  }
}

console.log(new SavingsAccount("Samir", 5).interestRate);
console.log(new CurrentAccount("Asha", 10000).overdraftLimit);
export {};