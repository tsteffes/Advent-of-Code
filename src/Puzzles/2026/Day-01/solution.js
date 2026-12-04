require('../../../Helpers/global');

const parser = i => {
  return i.map(v => parseInt(v, 10));
};
const solver = (vals, config) => {
  var grouped = _.countBy(vals, v => v);
  var mapped = Object.entries(grouped).map(([k, v]) => {
    return { id: parseInt(k, 10), count: v };
  });
  var sorted = _.sortBy(mapped, v => v.count);
  if (config.part === 1) {
    sorted = sorted.reverse();
  }

  return _.take(sorted, 3)
    .map(v => v.id)
    .reduce((prev, cur) => prev * cur, 1);
};
new Puzzle(2026, 1)
  .withParser(parser)
  .withSolver(solver)
  .solve();

// Part 1 solution: 165807936
// Part 2 solution: 302342992
