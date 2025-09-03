import { assert, assertFalse } from '@std/assert';
import { isTrue, isTruthy } from './true.ts';

Deno.test('isTruthy', () => {
  assertFalse(isTruthy(0));
  assertFalse(isTruthy(-0));
  assert(isTruthy(1));
  assert(isTruthy({}));
  assertFalse(isTruthy(false));
  assertFalse(isTruthy(NaN));
  assertFalse(isTruthy(undefined));
  // @ts-expect-error won't exist on type
  assertFalse(isTruthy({}.foo));
  assertFalse(isTruthy([].at(4)));
});

Deno.test('isTrue', () => {
  assert(isTrue(true));
  assertFalse(isTrue(0));
  assertFalse(isTrue(-0));
  assertFalse(isTrue(1));
  assertFalse(isTrue({}));
  assertFalse(isTrue(false));
  assertFalse(isTrue(NaN));
  assertFalse(isTrue(undefined));
  // @ts-expect-error won't exist on type
  assertFalse(isTrue({}.foo));
  assertFalse(isTrue([].at(4)));
});
