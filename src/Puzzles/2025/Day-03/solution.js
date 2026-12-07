require('../../../Helpers/global');

const parser = i => i;
const solver = (o, config) => {
  const joltages = [];
  const startingIndices = [...Array(config.num).keys()];
  for (let bank of o) {
    let max = 0;

    // i tracks how far to shift the starting indices each loop
    for (let i = 0; i <= (bank.length - startingIndices.length); i++) {
      const indices = startingIndices.map(v => v + i);
      console.log();

      // j tracks which of the indices is being incrimented
      for (let j = indices.length - 1; j >= 0; j--) {
        for (; indices[j] < (bank.length - (indices.length - j)); indices[j] += 1)
        {
          console.log(JSON.stringify(indices));
          let val = parseInt(indices.map(v => bank[v]).join(''), 10);
          if (val > max) {
            max = val;
          }
        }

        console.log(JSON.stringify(indices));
        let val = parseInt(indices.map(v => bank[v]).join(''), 10);
        if (val > max) {
          max = val;
        }
      }
    }

    joltages.push(max);

    // for (let i = 0; i < bank.length - 1; i++) {
    //   for (let j = i + 1; j < bank.length; j++) {
    //     let val = parseInt(bank[i] + bank[j]);
    //     if (val > max) {
    //       max = val;
    //     }
    //   }
    // }
  }

  // 3114910778619
  // 3121910778619 target

  return _.sum(joltages);
};
new Puzzle(2025, 3)
  .withParser(parser)
  .withSolver(solver)
  .solve([{ num: 2 }, { num: 12 }]);

// Part 1 solution: 17613
// Part 2 solution:
