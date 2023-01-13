export interface IEpoch {
  network_epoch_height: number;
  pool_epoch_height: number;
}

export interface IBalanceStaked {
  base_account_balance: {
    classic_near_balance: string;
    classic_near_balance_token_coverage: string;
    common_near_balance: string;
    token_balance: string;
  } | null;
  investment_account_balance: {
    near_balance: string;
    near_balance_token_coverage: string;
  } | null;
}

export interface IStorageStakingPrice {
  per_delayed_withdrawal_fund_delayed_withdrawal: string;
  per_delayed_withdrawal_fund_investment_withdrawal: string;
  per_fungible_token_account: string;
  per_validating_node_distribution: string;
  per_validating_node_investor: string;
  per_validating_node_validator: string;
}

export interface IFund {
  staked_balance: string;
  unstaked_balance: string;
  common_balance: string;
  classic_unstaked_balance: string;
  classic_staked_balance: string;
  investment_staked_balance: string;
  common_staked_balance: string;
}

export interface IDelayWithdrawalDetails {
  epoch_quantity_to_take_delayed_withdrawal: number;
  near_amount: string;
}

export interface IValidators {
  account_id: string;
  classic_staked_balance: string;
  investment_staked_balance: string;
  last_stake_increasing_epoch_height: null;
  last_update_info_epoch_height: number;
}

export interface IInvestorInvestment {
  distribution_registry: string[];
  staked_balance: string;
}

interface IStorageStakingRequestedCoverage {
  per_method_delayed_withdraw: string;
  per_method_delayed_withdraw_from_validator: [string, string[]] | null;
  per_method_deposit: string;
  per_method_deposit_on_validator: [string, string[]] | null;
}

export interface IFullStats {
  fee_registry_light: {
    instant_withdraw_fee: { numerator: number; denominator: number };
    reward_fee: { numerator: number; denominator: number };
  };
  fund: IFund;
  storage_staking_price: IStorageStakingPrice;
  total_token_supply: string;
}

export interface IFullStatsAcc {
  account_balance: IBalanceStaked;
  delayed_withdrawal_details: IDelayWithdrawalDetails;
  full: IFullStats;
  investor_investment: IInvestorInvestment;
  storage_staking_requested_coverage: IStorageStakingRequestedCoverage;
}
