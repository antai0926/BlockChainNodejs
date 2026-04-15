import { Block } from "./modules/Block/Block";

function main(): void {
  const block = Block.from({
    timestamp: new Date().toISOString(),
    lastHash: "----",
    hash: "abcd1234",
    data: { msg: "hello" }
  });

  console.log("Created block:", block);
}

main();
