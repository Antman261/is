import { assert, assertFalse } from '@std/assert';
import { isDefined, isNullish, isUndefined } from './defined.ts';

Deno.test('isDefined ', () => {
  assert(isDefined(0));
  assert(isDefined({}));
  assert(isDefined(false));
  assert(isDefined(NaN));
  assertFalse(isDefined(undefined));
  assertFalse(isDefined(null));
  // @ts-expect-error won't exist on type
  assertFalse(isDefined({}.foo));
  assertFalse(isDefined([].at(4)));
});

Deno.test('isUndefined ', () => {
  assertFalse(isUndefined(0));
  assertFalse(isUndefined({}));
  assertFalse(isUndefined(false));
  assertFalse(isUndefined(NaN));
  assert(isUndefined(undefined));
  // @ts-expect-error won't exist on type
  assert(isUndefined({}.foo));
  assert(isUndefined([].at(4)));
  const x: number | undefined = 1;
  if (isUndefined(x)) return;
  assert(x);
});

Deno.test('isNullish', () => {
  assert(isNullish(null));
  assert(isNullish(undefined));
  assert(isNullish([].at(0)));
  assertFalse(isNullish(''));
  assertFalse(isNullish({}));
  assertFalse(isNullish(0));
  assertFalse(isNullish(0n));
  assertFalse(isNullish(-0));
  assertFalse(isNullish(false));
  assertFalse(isNullish(NaN));
});
