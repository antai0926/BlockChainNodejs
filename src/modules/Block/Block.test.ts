import { Block } from './Block';
import { GENESIS_DATA } from '../../config';

describe('Block', () => {
  it('should create a block with the given properties', () => {
    const blockProps = {
      timestamp: Date.now(),
      lastHash: '----',
      hash: 'abcd1234',
      data: { msg: 'hello' },
    };

    const block = new Block(blockProps);

    expect(block.timestamp).toEqual(blockProps.timestamp);
    expect(block.lastHash).toEqual(blockProps.lastHash);
    expect(block.hash).toEqual(blockProps.hash);
    expect(block.data).toEqual(blockProps.data);
  });

  describe('genesis', () => {
    const genesisBlock = Block.genesis();
    it('should a Block instance', () => {
      expect(genesisBlock).toBeInstanceOf(Block);
    });

    it('should return the genesis data', () => {
      expect(genesisBlock).toEqual(GENESIS_DATA);
    });
  });
});
