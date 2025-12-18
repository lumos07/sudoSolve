import initWasmModule from "../../cpp-solver/sudoku_wasm.js";

let solveFn = null;

const init = async () => {
  const Module = await initWasmModule();
  solveFn = Module.cwrap("solve", "string", ["string"]);
};

const cache = {};

const distance = (p1, p2) => {
  let d = 0;
  for (let i = 0; i < p1.length; i++) {
    if (p1[i] !== p2[i]) d++;
  }
  return d;
};

const solver = puzzle => {
  for (const cachedPuzzle in cache) {
    if (distance(puzzle, cachedPuzzle) < 5) {
      return cache[cachedPuzzle];
    }
  }

  const solution = solveFn(puzzle);
  if (solution.length !== 0) {
    cache[puzzle] = solution;
  }
  return solution;
};

export { solver, init };
