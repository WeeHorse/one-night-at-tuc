import { input } from '@inquirer/prompts';
import Location from './location.js';

export default class Hall extends Location {

  #floorIsMopped = false;

  constructor(player) {
    super(player);
    this.message = `
    You are in a dim large hall.
    There is water on the floor, seemingly comming from the windows.
    There is an more narrow corridor ahead, bathrooms in front of you and a kitchen area to the left.
    Commands: mop floor, go corridor, go bathroom, go kitchen
    `;
    this.menu();
  }

  async menu() {
    const response = await input({ message: this.message });

    if (response == 'mop floor') {
      console.log("Mop.. mop.. mop.. good job!");
      this.#floorIsMopped = true;
      await this.menu();
      return;
    }

    if (!this.#floorIsMopped) {
      console.log('You fall and now you are wet and in pain!');
      await this.menu();
      return;
    }

    switch (response) {
      case "go corridor":
        return;
        break;
      case "go bathroom":
        return;
        break;
      case "go kitchen":
        return;
        break;
      default:
        console.log("What??");
    }
    await this.menu();
  }

}