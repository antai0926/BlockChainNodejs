import BlockChain from './index';
import Block from '../Block';

describe('BlockChain', () => {
  let blockChain: BlockChain;

  beforeEach(() => {
    blockChain = new BlockChain();
  });

  it('contains a chain array instance', () => {
    expect(blockChain.chain).toBeInstanceOf(Array);
  });

  it('starts with the genesis block', () => {
    expect(blockChain.chain[0]).toEqual(Block.genesis());
  });

  describe('isValidChain()', () => {
    describe('when the chain does not start with the genesis block', () => {
      it('returns false', () => {
        (blockChain.chain[0] as any) = { data: 'fake-genesis' };
        expect(BlockChain.isValidChain(blockChain.chain)).toBe(false);
      });
    });

    describe('when the chain starts with the genesis block and has multiple blocks', () => {
      beforeEach(() => {
        blockChain.addBlock({ data: 'data1' });
        blockChain.addBlock({ data: 'data2' });
        blockChain.addBlock({ data: 'data3' });
      });
      describe('and a lastHash reference has changed', () => {
        it('returns false', () => {
          (blockChain.chain[2] as any).lastHash = 'broken-lastHash';
          expect(BlockChain.isValidChain(blockChain.chain)).toBe(false);
        });
      });

      describe('and the chain contains a block with an invalid field', () => {
        it('returns false', () => {
          (blockChain.chain[2] as any).lastHash = 'some-bad-and-invalid-data';
          expect(BlockChain.isValidChain(blockChain.chain)).toBe(false);
        });
      });

      describe('and the chain does not contain any invalid blocks', () => {
        it('returns true', () => {
          expect(BlockChain.isValidChain(blockChain.chain)).toBe(true);
        });
      });
    });
  });
});
