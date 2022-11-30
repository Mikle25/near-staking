// import { Contract } from 'near-api-js';
//
// export declare class ContractNear extends Contract {
//   deposit: ({ amount: string }, gas: string, amount: string) => void;
//   deposit_on_validator: (
//     { near_amount: string, validator_account_id: string },
//     gas: string,
//     amount: string,
//   ) => void;
//   instant_withdraw: ({ token_amount: string }, gas: string) => Promise;
//   delayed_withdraw: (
//     { token_amount: string },
//     gas: string,
//     amount: string,
//   ) => void;
//   delayed_withdraw_from_validator: (
//     { near_amount: string, validator_account_id: string },
//     gas: string,
//     amount: string,
//   ) => void;
//   take_delayed_withdrawal: ({
//     delayed_withdrawal_account_id: string,
//   }) => Promise;
//   get_total_token_supply: () => string;
//   is_account_registered: ({ account_id: string }) => boolean;
//   get_storage_staking_price: () => {
//     per_delayed_withdrawal_fund_account: string;
//     per_delayed_withdrawal_fund_investment_withdrawal: string;
//     per_fungible_token_account: string;
//     per_validating_node_distribution: string;
//     per_validating_node_investor: string;
//     per_validating_node_validator: string;
//   };
//   get_available_for_staking_balance: () => string;
//   // get_token_amount_from_near_amount: ({ near_amount: string }) => string;
//   // get_near_amount_from_token_amount: ({ token_amount: string }) => string;
//   is_investor: ({ account_id: string }) => boolean;
//   can_take_delayed_withdrawal: ({
//     delayed_withdrawal_account_id: string,
//   }) => unknown;
//   get_investor_investment_info: ({ account_id: string }) => {
//     distribution_registry: string[];
//     staked_balance: string;
//   };
//   get_validator_info_registry: () => Array<{
//     account_id: string;
//     classic_staked_balance: string;
//     investment_staked_balance: string;
//     last_stake_increasing_epoch_height: null;
//     last_update_info_epoch_height: number;
//   }>;
//   //resp (token, near)
//   get_account_balance: ({ account_id: string }) => string[];
//   // resp (token_balance, common_near_balance, common_near_balance - investment_near_balance, investment_near_balance)
//   get_management_fund: () => string[];
//   // resp (epoch, value)
//   get_delayed_withdrawal_details: () => string[];
// }
