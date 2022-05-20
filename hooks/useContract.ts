import { useConnection } from '../providers';
import { utils, DEFAULT_FUNCTION_CALL_GAS } from 'near-api-js';
import { useCallback } from 'react';

interface UseContractMethods {
  stake: (value: string) => void;
  unstake: (value: string) => void;
  // testSend: (value: string) => void;
  withdrawAll: () => void;
}

const useContract = (): UseContractMethods => {
  const { initialNear } = useConnection();

  const stake = useCallback(async (value: string) => {
    const { contract } = await initialNear;

    await contract.deposit_and_stake?.(
      {
        amount: utils.format.parseNearAmount(value),
      },
      DEFAULT_FUNCTION_CALL_GAS,
      utils.format.parseNearAmount(value),
    );

    // await acc.functionCall({
    //   contractId: contract_id,
    //   methodName: 'deposit_and_stake',
    //   args: {},
    //   gas: DEFAULT_FUNCTION_CALL_GAS,
    //   attachedDeposit: utils.format.parseNearAmount(value),
    // });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const unstake = useCallback(async (value: string) => {
    const { contract } = await initialNear;

    await contract.unstake?.({ amount: utils.format.parseNearAmount(value) });

    // await acc.functionCall({
    //   contractId: contract_id,
    //   methodName: 'unstake',
    //   args: { amount: utils.format.parseNearAmount(value) },
    //   gas: DEFAULT_FUNCTION_CALL_GAS,
    // });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const withdrawAll = useCallback(async () => {
    const { walletConnection, contract_id } = await initialNear;
    const acc = walletConnection.account();

    await acc.functionCall({
      contractId: contract_id,
      methodName: 'withdraw_all',
      args: {},
      gas: DEFAULT_FUNCTION_CALL_GAS,
    });

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  //Todo test send
  // const testSend = async (value: string) => {
  //   const { walletConnection, contract_id } = await initialNear;
  //
  //   const acc = walletConnection.account();
  //
  //   await acc.functionCall({
  //     contractId: contract_id,
  //     methodName: 'unstake',
  //     args: { amount: utils.format.parseNearAmount(value) },
  //     gas: DEFAULT_FUNCTION_CALL_GAS,
  //     attachedDeposit: utils.format.parseNearAmount(value),
  //   });
  //
  //   await acc.functionCall({
  //     contractId: contract_id,
  //     methodName: 'unstake_all',
  //     args: { amount: utils.format.parseNearAmount(value) },
  //     gas: DEFAULT_FUNCTION_CALL_GAS,
  //     // attachedDeposit: utils.format.parseNearAmount(value),
  //   });
  //
  //   await acc.functionCall({
  //     contractId: contract_id,
  //     methodName: 'deposit_and_stake',
  //     args: { amount: utils.format.parseNearAmount(value) },
  //     gas: DEFAULT_FUNCTION_CALL_GAS,
  //     attachedDeposit: utils.format.parseNearAmount(value),
  //   });
  // };

  const getStakeBalance = useCallback(async (address: string) => {
    const { contract } = await initialNear;

    console.log(await contract.get_account?.({ account_id: address }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  getStakeBalance('mikle25.testnet');

  return {
    stake,
    unstake,
    // testSend,
    withdrawAll,
  };
};

export default useContract;
