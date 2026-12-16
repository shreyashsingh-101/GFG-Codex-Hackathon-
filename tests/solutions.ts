// Expected variant indices by stable ID. Keep this independent of the case evaluator.
// DEBUG-006 uses [servers, admission rate, cache] rather than one implementation.
export const solutions: Record<string, number[][]> = {
  "DEBUG-001": [[1], [2]],
  "DEBUG-002": [[1]],
  "DEBUG-003": [[1], [2]],
  "DEBUG-004": [[1]],
  "DEBUG-005": [[1], [2]],
  "DEBUG-006": [
    [3, 60, 1],
    [4, 80, 1],
    [4, 60, 1],
  ],
};
function series(first: number, expected: number[]) {
  expected.forEach((index, offset) => {
    solutions["DEBUG-" + String(first + offset).padStart(3, "0")] = [[index]];
  });
}
series(7, [2, 1, 1, 2, 2, 2, 1, 2, 1, 1]);
series(17, [1, 2, 2, 2, 1, 1, 2, 1]);
series(25, [1, 1, 2, 2, 1, 2, 1, 1, 1]);
series(34, [1, 2, 2, 1, 1, 2, 1, 2]);
series(42, [2, 1, 1, 2, 1, 2, 1, 2, 1]);
