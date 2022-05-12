import { useConnection } from '../providers';
import { utils, DEFAULT_FUNCTION_CALL_GAS } from 'near-api-js';

interface ContractMethods {
  stake: (value: string) => void;
  unstake: (value: string) => void;
  testSend: (value: string) => void;
}

const useContract = (): ContractMethods => {
  const { initialNear } = useConnection();

  const stake = async (value: string) => {
    const { contract } = await initialNear;

    await contract?.deposit_and_stake(
      {
        arg_name: 'amount',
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
  };

  const unstake = async (value: string) => {
    const { contract } = await initialNear;

    await contract?.unstake({ amount: utils.format.parseNearAmount(value) });

    // await acc.functionCall({
    //   contractId: contract_id,
    //   methodName: 'unstake',
    //   args: { amount: utils.format.parseNearAmount(value) },
    //   gas: DEFAULT_FUNCTION_CALL_GAS,
    // });
  };

  //Todo test send
  const testSend = async (value: string) => {
    const { walletConnection, contract_id } = await initialNear;

    const acc = walletConnection.account();

    await acc.functionCall({
      contractId: contract_id,
      methodName: 'unstake',
      args: { amount: utils.format.parseNearAmount(value) },
      gas: DEFAULT_FUNCTION_CALL_GAS,
      // attachedDeposit: utils.format.parseNearAmount('1'),
    });

    // await acc.functionCall({
    //   contractId: contract_id,
    //   methodName: 'deposit_and_stake',
    //   args: {},
    //   gas: DEFAULT_FUNCTION_CALL_GAS,
    //   attachedDeposit: utils.format.parseNearAmount(value),
    // });
  };

  const getStakeBalance = async (address: string) => {
    const { contract } = await initialNear;

    console.log(await contract?.get_account({ account_id: address }));
  };

  getStakeBalance('mikle25.testnet');

  return {
    stake,
    unstake,
    testSend,
  };
};

export default useContract;
