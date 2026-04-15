import { BlockProps } from './types';
import { GENESIS_DATA } from '../../config';

export class Block {
  public readonly timestamp: BlockProps['timestamp'];
  public readonly lastHash: BlockProps['lastHash'];
  public readonly hash: BlockProps['hash'];
  public readonly data: BlockProps['data'];

  constructor(props: BlockProps) {
    const { timestamp, lastHash, hash, data } = props;
    this.timestamp = timestamp;
    this.lastHash = lastHash;
    this.hash = hash;
    this.data = data;
  }

  static genesis() {
    return new this(GENESIS_DATA);
  }
}
