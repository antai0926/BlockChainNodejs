import { Block } from './modules/Block/Block';

function main(): void {
  const block = Block.from({
    timestamp: Date.now(),
    lastHash: '----',
    hash: 'abcd1234',
    data: { msg: 'hello' },
  });

  console.log('Created block:', block);
}

main();
