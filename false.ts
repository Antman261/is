/**
 * Check if the parameter coerces to false. Use isFalsy to disambiguate intentionally matching on all falsy values: `null`, `undefined`, `false`, `NaN`, `0`, `-0`, `0n`, `''`, and `document.all`
 */
export function isFalsy<T extends unknown>(x: T | undefined): boolean {
  return !!x === false;
}

/**
 * Check if the parameter is strictly false. Use isFalse to disambiguate exclusively matching the value `false`
 */
export function isFalse(x: unknown | undefined): x is false {
  return x === false;
}
