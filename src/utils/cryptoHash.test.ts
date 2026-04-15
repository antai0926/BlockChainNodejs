import { cryptoHash } from './cryptoHash';

describe('cryptoHash()', () => {
  it('generates a SHA-256 hash of the input data', () => {
    const data = 'foo';
    const expectedHash = 'b2213295d564916f89a6a42455567c87c3f480fcd7a1c15e220f17d7169a790b';
    expect(cryptoHash(data)).toEqual(expectedHash);
  });

  it('produces the same hash with the same input arguments in any order', () => {
    expect(cryptoHash('one', 'two', 'three')).toEqual(cryptoHash('three', 'one', 'two'));
  });

  it('produces a unique hash when the properties have changed on an input', () => {
    const foo: Record<string, any> = {};
    const originalHash = cryptoHash(foo);
    foo['a'] = 'a';

    expect(cryptoHash(foo)).not.toEqual(originalHash);
  });
});
