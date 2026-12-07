require('../../../Helpers/global');

const obj = { 'r': 0, 'o': 1, 'y': 2, 'g': 3, 'b': 4, 'v': 5 };
const arr = ['r', 'o', 'y', 'g', 'b', 'v'];
const parser = i => i[0].split('');
const solver = (vals, config) => {
  var state = { pos: 'r', travel: 0 };

  if (config.part === 1) {
    for (let v of vals) {
      var travel = state.pos === v ? 6 : (obj[v] - obj[state.pos] + 6) % 6;
      state.pos = v;
      state.travel += travel;
    }

    return state.travel;
  }

  while (vals.length > 0) {
    for (let dist = 6; dist > 0; dist--) {
      let farthest = arr[(obj[state.pos] + dist) % 6];
      let idx = _.indexOf(vals, farthest);
      if (idx >= 0) {
        var travel = state.pos === vals[idx] ? 6 : (obj[vals[idx]] - obj[state.pos] + 6) % 6;
        state.pos = vals[idx];
        state.travel += travel;
        vals.splice(idx, 1);
        break;
      }
    }
  }

  return state.travel;
};
new Puzzle(2026, 2)
  .withParser(parser)
  .withSolver(solver)
  .solve();

// Part 1 solution: 3690
// Part 2 solution:
