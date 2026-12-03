import { fetchInput } from "helpers";
const terrain: number[][] = (await fetchInput(3))
  .trim()
  .split("\n")
  .map((x) => x.split("").map((y) => (y === "#" ? 1 : 0)));

const LENGTH = terrain.length;

function* trees(): Generator<point, any> {
  for (let x = 0; x < LENGTH; x++) {
    for (let y = 0; y < LENGTH; y++) {
      const value = terrain[x][y];
      if (value === 1) {
        yield { x, y };
      }
    }
  }
}

const { groupByX, groupByY } = trees().reduce(
  ({ groupByX, groupByY }, { x, y }) => {
    let row = groupByX.get(x);
    if (!row) {
      groupByX.set(x, []);
      row = groupByX.get(x);
    }
    row.push(y);

    let column = groupByY.get(y);
    if (!column) {
      groupByY.set(y, []);
      column = groupByY.get(y);
    }

    column.push(x);

    return {
      groupByX,
      groupByY,
    };
  },
  {
    groupByX: new Map<number, number[]>(),
    groupByY: new Map<number, number[]>(),
  },
);

let FLAT_SQUARES = 0;
for (const { x, y } of trees()) {
  const yVal = groupByX.get(x);
  const xVal = groupByY.get(y);

  const yIndex = yVal.findIndex((y_) => y === y_);
  const xIndex = xVal.findIndex((x_) => x === x_);

  if (yIndex + 1 === yVal.length) {
    continue;
  }

  if (xIndex + 1 == xVal.length) {
    continue;
  }

  for (const ySlice of yVal.slice(yIndex + 1)) {
    const yDiff = ySlice - y;

    const slicedX = xVal.slice(xIndex + 1);
    const xColumnIndex = slicedX.findIndex((xSlice) => {
      const xDiff = xSlice - x;
      return xDiff === yDiff;
    });

    if (xColumnIndex === -1) {
      continue;
    }

    const bottomYRow = groupByX.get(slicedX[xColumnIndex]);

    if (!bottomYRow.includes(ySlice)) {
      continue;
    }

    if (!bottomYRow.includes(y)) {
      continue;
    }

    FLAT_SQUARES += 1;

    // console.table({
    //   x,
    //   y: String(y),
    //   ySlice: String(ySlice),
    //   yDiff: yDiff,
    // });
    // console.table({
    //   y: yVal.map((val) => {
    //     if (y === val) {
    //       return String(val);
    //     }
    //     if (ySlice === val) {
    //       return String(val);
    //     }
    //     return val;
    //   }),
    //   bottomYRow,
    // });
    // console.table(
    //   xVal.map((val) => {
    //     if (val === x) {
    //       return String(val);
    //     }
    //     if (val === slicedX[xColumnIndex]) {
    //       return String(val);
    //     }
    //     return val;
    //   }),
    // );
  }
}

console.log(FLAT_SQUARES);

// let ROTATED_SQUARES = 0;
// for (const { x, y } of trees()) {
//   console.log({ x, y });

//   const rightMap = new Map();
//   const leftMap = new Map();

//   for (let leftY = 0; leftY < y; leftY++) {
//     const columnX = groupByY.get(leftY);
//     if (!columnX) {
//       break;
//     }
//     for (const leftSubX of columnX) {
//       const leftDiffX = x - leftSubX;
//       const diffY = y - leftY;
//       leftMap.set(diffY, { leftY, leftSubX, leftDiffX });
//     }
//   }

//   for (let rigthY = y + 1; rigthY < LENGTH; rigthY++) {
//     const columnX = groupByY.get(rigthY);
//     if (!columnX) {
//       break;
//     }
//     for (const rigthSubX of columnX) {
//       const rigthDiffX = x - rigthSubX;
//       const diffY = rigthY - y;
//       rightMap.set(diffY, { rigthY, rigthSubX, rigthDiffX });
//     }
//   }

//   const diffs = [];
//   for (let i = 0; i < LENGTH; i++) {
//     const right = rightMap.get(i);
//     if (!right) {
//       continue;
//     }

//     const left = leftMap.get(i);
//     if (!left) {
//       continue;
//     }

//     diffs.push({
//       diffY: i,
//       rightY: right.rigthY,
//       y,
//       leftY: left.leftY,
//       rigthDiffX: right.rigthDiffX,
//       leftDiffX: left.leftDiffX,
//       x,
//     });
//   }

//   console.table(
//     diffs.filter(({ rigthDiffX }) =>
//       diffs.some(
//         ({ leftDiffX }) => Math.abs(leftDiffX) === Math.abs(rigthDiffX),
//       ),
//     ),
//   );

//   // console.table(diffs);
// }

type point = {
  x: number;
  y: number;
};
