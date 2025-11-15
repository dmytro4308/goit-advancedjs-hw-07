class Key {
  private readonly signature: number;

  constructor() {
    this.signature = Math.random();
  }

  public getSignature(): number {
    return this.signature;
  }
}

class Person {
  constructor(private readonly key: Key) {}

  public getKey(): Key {
    return this.key;
  }
}

abstract class House {
  protected door: boolean = false;
  protected tenants: Person[] = [];  
  constructor(protected readonly key: Key) {}

  public comeIn(person: Person): void {
    if (this.door) {
      this.tenants.push(person);
      console.log("Welcome home! Tenant count:", this.tenants.length);
    } else {
      console.log("The door is closed. You can't come in.");
    }
  }

  public abstract openDoor(key: Key): void;
}

class MyHouse extends House {
  public openDoor(key: Key): void {
    if (key.getSignature() === this.key.getSignature()) {
      this.door = true;
      console.log("Door opened.");
    } else {
      this.door = false;
      console.log("Wrong key. Door remains closed.");
    }
  }
}

const key = new Key();

const house = new MyHouse(key);
const person = new Person(key);

house.openDoor(person.getKey());

house.comeIn(person);


export {};