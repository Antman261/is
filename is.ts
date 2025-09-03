import { isFalse } from './false.ts';

/**
 * Wrap a value in a shallow fluent interface for boolean checks.
 *
 * Use `is` to improve readability, for example:
 *
 * ```
 * const isFoo = is(foo)
 * if (isFoo.lessThan(bar)) doSomething(foo);
 * if (isFoo.not.eq(bar)) doSomethingElse(foo);
 * ```
 */
export function is<T extends unknown>(x: T) {
  return {
    /**
     * Check the wrapped value is less than the parameter. Throws if the wrapped value is not a number or bigint
     */
    lessThan: <Y extends number | bigint>(y: Y): boolean => {
      if (typeof x !== 'number' && typeof x !== 'bigint') {
        throw new TypeError('Cannot less-than compare non-numeric type');
      }
      return x < y;
    },
    /**
     * Check the wrapped value is greater than the parameter. Throws if the wrapped value is not a number or bigint
     */
    greaterThan: <Y extends number | bigint>(y: Y): boolean => {
      if (typeof x !== 'number' && typeof x !== 'bigint') {
        throw new TypeError('Cannot greater-than compare non-numeric type');
      }
      return x > y;
    },
    /**
     * Check the wrapped value strictly equals the parameter
     */
    eq: (y: T): boolean => x === y,
    /**
     * Check the wrapped value loosely equals the parameter
     */
    looseEq: (y: T): boolean => x == y,
    /**
     * Invert the checks
     */
    not: {
      /**
       * Check the wrapped value is NOT less than the parameter. Throws if the wrapped value is not a number or bigint
       */
      lessThan: <Y extends number | bigint>(y: Y): boolean => {
        if (typeof x !== 'number' && typeof x !== 'bigint') {
          throw new TypeError('Cannot less-than compare non-numeric type');
        }
        return isFalse(x < y);
      },
      /**
       * Check the wrapped value is NOT greater than the parameter. Throws if the wrapped value is not a number or bigint
       */
      greaterThan: <Y extends number | bigint>(y: Y): boolean => {
        if (typeof x !== 'number' && typeof x !== 'bigint') {
          throw new TypeError('Cannot greater-than compare non-numeric type');
        }
        return isFalse(x > y);
      },
      /**
       * Check the wrapped value does NOT strictly equal the parameter
       */
      eq: (y: T): boolean => x !== y,
      /**
       * Check the wrapped value does not loosely equal the parameter
       */
      looseEq: (y: T): boolean => x != y,
    },
  };
}
