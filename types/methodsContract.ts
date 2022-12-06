export interface IEpoch {
  network_epoch_height: number;
  pool_epoch_height: number;
}

export interface IBalanceStaked {
  base_account_balance: {
    classic_near_balance: string;
    common_near_balance: string;
    token_balance: string;
  };
  investment_account_balance: string;
}

export interface IStorageStakingPrice {
  per_delayed_withdrawal_fund_account: string;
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

export interface IFullStats {
  account_balance: IBalanceStaked;
  delayed_withdrawal_details: IDelayWithdrawalDetails;
  fund: IFund;
  storage_staking_price: IStorageStakingPrice;
  total_token_supply: string;
}
