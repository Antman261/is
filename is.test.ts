import { assert, assertFalse } from '@std/assert';
import { is } from './is.ts';

Deno.test('is', () => {
  assert(is(5).greaterThan(4));
  assertFalse(is(5).not.greaterThan(4));
});
