import { assert, assertFalse } from '@std/assert';
import { isFalse, isFalsy } from './false.ts';

Deno.test('isFalsy', () => {
  assert(isFalsy(0));
  assert(isFalsy(-0));
  assert(isFalsy(0));
  assertFalse(isFalsy(1));
  assertFalse(isFalsy({}));
  assert(isFalsy(false));
  assert(isFalsy(NaN));
  assert(isFalsy(null));
  assert(isFalsy(undefined));
  // @ts-expect-error won't exist on type
  assert(isFalsy({}.foo));
  assert(isFalsy([].at(4)));
});

Deno.test('isFalse', () => {
  assertFalse(isFalse(0));
  assertFalse(isFalse(-0));
  assertFalse(isFalse(0n));
  assertFalse(isFalse(1));
  assertFalse(isFalse({}));
  assert(isFalse(false));
  assertFalse(isFalse(NaN));
  assertFalse(isFalse(null));
  assertFalse(isFalse(undefined));
  // @ts-expect-error won't exist on type
  assertFalse(isFalse({}.foo));
  assertFalse(isFalse([].at(4)));
});
