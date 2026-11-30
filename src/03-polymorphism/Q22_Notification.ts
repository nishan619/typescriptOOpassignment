class Notification {
  public send(): void { console.log("Sending notification"); }
}
class EmailNotification extends Notification {
  public override send(): void { console.log("Sending an email notification"); }
}
class SMSNotification extends Notification {
  public override send(): void { console.log("Sending an SMS notification"); }
}

new EmailNotification().send();
new SMSNotification().send();
export {};