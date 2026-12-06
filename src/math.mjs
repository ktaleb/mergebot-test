export function abs(a) { return a < 0 ? -a : a; }
export function add(a, b) { return a + b; }
export function mul(a, b) { return a * b; }
export function sub(a, b) { return a - b; }
export function div(a, b) {
  if (b === 0) throw new RangeError('division by zero');
  return a / b;
}
export function mod(a, b) { return ((a % b) + b) % b; }
export function sqr(a) { return a * a; }
export function neg(a) { return -a; }
