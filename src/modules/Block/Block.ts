import { BlockProps } from "./types";

export class Block {
  public readonly timestamp: BlockProps["timestamp"];
  public readonly lastHash: BlockProps["lastHash"];
  public readonly hash: BlockProps["hash"];
  public readonly data: BlockProps["data"];

  constructor(props: BlockProps) {
    const { timestamp, lastHash, hash, data } = props;
    this.timestamp = timestamp;
    this.lastHash = lastHash;
    this.hash = hash;
    this.data = data;
  }

  static from(props: BlockProps): Block {
    return new Block(props);
  }
}
