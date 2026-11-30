interface User {
  username: string;
  email: string;
  displayDetails(): void;
}

class Admin implements User {
  constructor(
    public username: string,
    public email: string,
    public role: string
  ) {}

  public displayDetails(): void {
    console.log(`Username: ${this.username}`);
    console.log(`Email: ${this.email}`);
    console.log(`Role: ${this.role}`);
  }
}

new Admin("samir", "samir@example.com", "Administrator").displayDetails();
export {};