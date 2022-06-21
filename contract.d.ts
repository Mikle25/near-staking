import { Contract } from 'near-api-js';

export declare class ContractNear extends Contract {
  deposit: ({ amount: string }, string, string) => void;
  unstake: ({ amount: string }) => void;
  withdraw: ({ yocto_token_amount: string }, stirng) => void;
  get_account_balance: ({ account_id: string }) => string;
}
