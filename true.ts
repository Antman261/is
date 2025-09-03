/**
 * Check if the parameter coerces to true (is truthy). Use isTruthy to disambiguate intentionally not matching on all falsy values: `null`, `undefined`, `false`, `NaN`, `0`, `-0`, `0n`, `''`, and `document.all`
 */
export function isTruthy<T extends unknown>(x: T | undefined): x is T {
  return !!x === true;
}

/**
 * Check if the parameter is strictly true. Use isTrue to disambiguate exclusively matching the value `true`
 */
export function isTrue(x: unknown | undefined): x is true {
  return x === true;
}
