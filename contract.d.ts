import { Contract } from 'near-api-js';

export declare class ContractNear extends Contract {
  deposit_and_stake: <T, I, P>(T, I, P) => void;
  unstake: <T>(T) => void;
  get_account: <T>(T) => T;
}
