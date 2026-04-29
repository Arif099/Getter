// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

class Rectangle {
  constructor(length, width, height) {
    this.length = length;
    this.width = width;
    this.height = height;
  }

  get area() {
    return this.length * this.width;
  }

  get volume() {
    return this.area * this.height;
  }
}

const rectangle1 = new Rectangle(10, 5, 5);

console.log(`Length: ${rectangle1.length}`);
console.log(`width: ${rectangle1.width}`);
console.log(`Area: ${rectangle1.area}`);
console.log(`Volume: ${rectangle1.volume}`);
