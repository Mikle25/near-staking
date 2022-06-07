import { Contract } from 'near-api-js';

export declare class ContractNear extends Contract {
  deposit: <T, I, P>(T, I, P) => void;
  unstake: <T>(T) => void;
  withdraw: <T, I>(T, I) => void;
  get_account_balance: <T>(T) => string;
}
