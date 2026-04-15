import BlockChain from './index';
import Block from '../Block';

describe('BlockChain', () => {
  const blockChain = new BlockChain();

  it('contains a chain array instance', () => {
    expect(blockChain.chain).toBeInstanceOf(Array);
  });

  it('starts with the genesis block', () => {
    expect(blockChain.chain[0]).toEqual(Block.genesis());
  });
});
