import { fetchInput } from "helpers";

let counter = 0;
function* generator(): Generator<string, string> {
  const pattern = "roygbv";
  let i = 0;
  while (true) {
    if (pattern.length === i) {
      i = 0;
    }
    yield pattern[i];
    i += 1;
    counter += 1;
  }
}
const gen = generator();
const program = (await fetchInput(2)).trim().split("");

for (const command of program) {
  while (true) {
    const { value: cursor } = gen.next();
    if (cursor === command) {
      break;
    }
  }
}

console.log(counter);
