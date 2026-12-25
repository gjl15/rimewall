// One connected maze: a zig-zag down each lane, bends past the side flag, a spiral round the centre flag, two bars before the base.
module.exports = function mazeWalls() {
  const walls = [], H = (r, a, b) => { const w = []; for (let c = Math.min(a, b); c <= Math.max(a, b); c += 1) w.push([r, c]); walls.push(w); }, V = (c, a, b) => { const w = []; for (let r = a; r <= b; r += 1) w.push([r, c]); walls.push(w); };
  [(c) => c, (c) => 40 - c].forEach((m) => {
    for (let r = 32, k = 0; r <= 46; r += 2, k += 1) k % 2 ? H(r, m(2), m(13)) : H(r, m(1), m(12));
    V(m(6), 47, 53); V(m(8), 48, 54); V(m(10), 47, 53); V(m(12), 48, 54); V(m(14), 44, 53);
  });
  H(45, 18, 24); V(24, 46, 53); H(53, 16, 23); V(16, 45, 52);        // outer turn, open at (45,17)
  H(47, 20, 22); V(22, 48, 51); H(51, 18, 21); V(18, 46, 50);        // inner turn, open at (47,19)
  H(43, 17, 22); H(41, 18, 23);
  return walls;
};
