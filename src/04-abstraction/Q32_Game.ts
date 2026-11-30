abstract class Game {
  public abstract start(): void;
}

class FootballGame extends Game {
  public start(): void { console.log("Football game started"); }
}
class CricketGame extends Game {
  public start(): void { console.log("Cricket game started"); }
}

new FootballGame().start();
new CricketGame().start();
export {};