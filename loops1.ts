
const numbers = [10, 13, 20, 25, 38, 35, 40];

//Part 1: Filtering
// 1) Numbers >= 25
const greaterOrEqual25 = numbers.filter(num => num >= 25);
console.log('Numbers >= 25:', greaterOrEqual25);

// 2) Numbers divisible by 5
const divisibleBy5 = numbers.filter(num => num % 5 === 0);
console.log('Numbers divisible by 5:', divisibleBy5);



//Part 2: Mapping
// 3) Square each number
const squaredNumbers = numbers.map(num => num * num);
console.log('Squared numbers:', squaredNumbers);

// 4) Multiply each number by 2
const doubledNumbers = numbers.map(num => num * 2);
console.log('Doubled numbers:', doubledNumbers);



//Part 3: Combining Filtering and Mapping
// 5) Numbers >= 20, then squared
const filteredAndSquared = numbers
  .filter(num => num >= 20)
  .map(num => num * num);
console.log('Numbers >= 20, then squared:', filteredAndSquared);

// 6) Numbers divisible by 5, then multiplied by 3
const divisibleBy5Times3 = numbers
  .filter(num => num % 5 === 0)
  .map(num => num * 3);
console.log('Numbers divisible by 5, then multiplied by 3:', divisibleBy5Times3);