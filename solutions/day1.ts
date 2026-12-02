import { fetchInput } from "helpers";

const input = await fetchInput(1);

console.log(input);

const COUNTS = new Map<number, number>();
input.split("\n").forEach((n) => {
  const number = Number(n);
  const savedNumber = COUNTS.get(number);
  if (savedNumber === undefined) {
    COUNTS.set(number, 1);
  } else {
    COUNTS.set(number, savedNumber + 1);
  }
});

const result = COUNTS.entries()
  .toArray()
  .sort(([, a], [, b]) => b - a)
  .slice(0, 3)
  .map(([num]) => num)
  .reduce((partialMultiply, a) => partialMultiply * a, 1);

COUNTS;

console.log(result);
