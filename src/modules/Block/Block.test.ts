describe('Block', () => {
  it('should create a block with the given properties', () => {
    const blockProps = {
      timestamp: new Date().toISOString(),
      lastHash: '----',
      hash: 'abcd1234',
      data: { msg: 'hello' }
    };

    const block = Block.from(blockProps);

    expect(block.timestamp).toBe(blockProps.timestamp);
    expect(block.lastHash).toBe(blockProps.lastHash);
    expect(block.hash).toBe(blockProps.hash);
    expect(block.data).toEqual(blockProps.data);
  });
}