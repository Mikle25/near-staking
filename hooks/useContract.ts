import { useConnection } from '../providers';
import { utils, DEFAULT_FUNCTION_CALL_GAS } from 'near-api-js';
import { useCallback } from 'react';

interface UseContractMethods {
  stake: (value: string) => void;
  instantWithdraw: (value: string) => void;
  delayWithdraw: (value: string) => void;
  // withdraw: (value: string) => void;
  getTokenAccountBalance: (accountId: string) => Promise<string>;
  getTokenSupply: () => Promise<string>;
  getManagementFundAmount: () => Promise<string>;
  getAvailableForStakingBalance: () => Promise<string>;
  getAccountRegister: (accountId: string) => Promise<boolean | undefined>;
  getStorageStakingPrice: () => Promise<string | undefined>;
}

const useContract = (): UseContractMethods => {
  const { initialNear } = useConnection();

  const stake = useCallback(
    async (value: string) => {
      const { walletConnection, contract_id } = await initialNear();

      const acc = walletConnection.account();

      await acc.functionCall({
        contractId: contract_id,
        methodName: 'deposit',
        args: { amount: utils.format.parseNearAmount(value) },
        gas: DEFAULT_FUNCTION_CALL_GAS,
        attachedDeposit: utils.format.parseNearAmount(value),
      });

      // await contract.deposit?.(
      //   {
      //     amount: utils.format.parseNearAmount(value),
      //   },
      //   DEFAULT_FUNCTION_CALL_GAS,
      //   utils.format.parseNearAmount(value),
      // );
    },
    [initialNear],
  );

  const instantWithdraw = useCallback(
    async (value: string) => {
      const { contract_id, walletConnection } = await initialNear();

      await walletConnection.account().functionCall({
        contractId: contract_id,
        methodName: 'instant_withdraw',
        args: { yocto_token_amount: utils.format.parseNearAmount(value) },
        gas: DEFAULT_FUNCTION_CALL_GAS,
      });

      // await contract.instant_withdraw?.(
      //   {
      //     yocto_token_amount: utils.format.parseNearAmount(value),
      //   },
      //   DEFAULT_FUNCTION_CALL_GAS,
      // );
    },
    [initialNear],
  );

  const delayWithdraw = useCallback(
    async (value: string) => {
      const { contract_id, walletConnection } = await initialNear();

      await walletConnection.account().functionCall({
        contractId: contract_id,
        methodName: 'withdraw',
        args: { yocto_token_amount: utils.format.parseNearAmount(value) },
        gas: DEFAULT_FUNCTION_CALL_GAS,
      });

      // await contract.withdraw?.(
      //   { yocto_token_amount: utils.format.parseNearAmount(value) },
      //   DEFAULT_FUNCTION_CALL_GAS,
      // );
    },
    [initialNear],
  );

  const getTokenAccountBalance = useCallback(
    async (accountId: string) => {
      const { walletConnection, contract_id } = await initialNear();

      try {
        return await walletConnection
          .account()
          .viewFunction(contract_id, 'get_token_account_balance', {
            account_id: accountId,
          });
      } catch (e) {
        console.error(e);
      }
    },
    [initialNear],
  );

  const getTokenSupply = useCallback(async () => {
    const { walletConnection, contract_id } = await initialNear();

    try {
      return await walletConnection
        .account()
        .viewFunction(contract_id, 'get_total_token_supply');
    } catch (e) {
      console.error(e);
    }
  }, [initialNear]);

  const getManagementFundAmount = useCallback(async () => {
    const { walletConnection, contract_id } = await initialNear();

    try {
      return await walletConnection
        .account()
        .viewFunction(contract_id, 'get_management_fund_amount');
    } catch (e) {
      console.error(e);
    }
  }, [initialNear]);

  const getAvailableForStakingBalance = useCallback(async () => {
    const { walletConnection, contract_id } = await initialNear();

    try {
      return await walletConnection
        .account()
        .viewFunction(contract_id, 'get_available_for_staking_balance');
    } catch (e) {
      console.error(e);
    }
  }, [initialNear]);

  const getAccountRegister = useCallback(
    async (accountId: string) => {
      const { contract } = await initialNear();

      try {
        return await contract.is_account_registered?.({
          account_id: accountId,
        });
      } catch (e) {
        console.error(e);
      }
    },
    [initialNear],
  );

  const getStorageStakingPrice = useCallback(async () => {
    // const { contract } = await initialNear();

    try {
      // return await contract.get_storage_staking_price_per_additional_token_account?.();
      return await Promise.resolve('100000000000000000000000');
    } catch (e) {
      console.error(e);
    }
  }, []);

  return {
    stake,
    instantWithdraw,
    delayWithdraw,
    // withdraw,
    getTokenAccountBalance,
    getManagementFundAmount,
    getTokenSupply,
    getAvailableForStakingBalance,
    getAccountRegister,
    getStorageStakingPrice,
  };
};

export default useContract;
