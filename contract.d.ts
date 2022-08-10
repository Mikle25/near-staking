import { Contract } from 'near-api-js';

export declare class ContractNear extends Contract {
  deposit: ({ amount: string }, gas: string, amount: string) => void;
  // unstake: ({ amount: string }) => void;
  withdraw: ({ yocto_token_amount: string }, gas: string) => void;
  instant_withdraw: ({ yocto_token_amount: string }, gas: string) => void;
  get_token_account_balance: ({ account_id: string }) => string;
  get_management_fund_amount: () => string;
  get_total_token_supply: () => string;
  is_account_registered: ({ account_id: string }) => boolean;
  get_storage_staking_price_per_additional_token_account: () => string;
  get_yocto_token_amount_from_yocto_near_amount: ({
    yocto_near_amount: string,
  }) => string;
  get_yocto_near_amount_from_yocto_token_amount: ({
    yocto_token_amount: string,
  }) => string;
}
