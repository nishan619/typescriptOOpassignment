class PasswordManager {
  private password: string;

  constructor(password: string) {
    this.password = password;
  }

  public checkPassword(input: string): boolean {
    return input === this.password;
  }
}

const manager = new PasswordManager("hello123");
console.log(manager.checkPassword("hello123") ? "Password matched" : "Wrong password");
export {};