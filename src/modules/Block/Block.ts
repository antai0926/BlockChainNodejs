import { BlockProps } from "./types";

export class Block {
  public readonly timestamp: number;
  public readonly lastHash: string;
  public readonly hash: string;
  public readonly data: any;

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
