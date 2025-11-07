function proccessArray(arr, callback) {
  for (let a = 0; a < arr.length; a++) {
    newData[a] = callback(a + 1);
  }
  return newData;
}

const arr1 = [1, 2, 3, 4, 5];
const newData = [];

const showNumber = (num) => `Number: ${num}`;
const makeDollar = (num) => `$: ${num}`;
const add5 = (num) => num + 5;

console.log(proccessArray(arr1, showNumber));
console.log(proccessArray(arr1, makeDollar));
console.log(proccessArray(arr1, add5));
