function rollAdice(dice, sides) {
  let result = [];
  let total = 0;
  for (let i = 1; i <= dice; i++) {
    let roll = Math.floor(Math.random() * sides) + 1;
    result.push(roll);
    total += roll;
  }

  return { result, total };
}

let dice = prompt("number of dice :");
let sides = prompt("number of sides :");

console.log(rollAdice(dice, sides));
