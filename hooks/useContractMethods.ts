import { useConnection } from '../providers';
import { utils } from 'near-api-js';
import { useCallback } from 'react';
import {
  ChangeFunctionCallOptions,
  ViewFunctionCallOptions,
} from 'near-api-js/lib/account';

type TFunctionCallProps = {
  methodName: SendMethods;
  value?: string;
  validatorId?: string;
  attDepos?: string;
};

const DEF_GAS = '300000000000000';
const DEF_STORAGE_COST = 0.1;

type SendMethods =
  | 'deposit'
  | 'deposit_on_validator'
  | 'instant_withdraw'
  | 'delayed_withdraw'
  | 'delayed_withdraw_from_validator'
  | 'take_delayed_withdrawal';

type ViewMethods =
  | 'get_total_token_supply'
  | 'get_storage_staking_price'
  | 'get_current_epoch_height'
  | 'can_take_delayed_withdrawal'
  | 'get_investor_investment'
  | 'get_validator_registry'
  | 'get_account_balance'
  | 'get_fund'
  | 'get_delayed_withdrawal_details'
  | 'get_full';

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
const useContractMethods = () => {
  const { initialNear, contractId } = useConnection();

  const functionCall = useCallback(
    async (props: TFunctionCallProps) => {
      const { walletConnection } = await initialNear();

      const value = utils.format.parseNearAmount(props.value);
      const attachedDeposit = utils.format.parseNearAmount(
        String(Number(props.value) + DEF_STORAGE_COST),
      );

      const options: ChangeFunctionCallOptions = {
        contractId: contractId,
        methodName: props.methodName,
        gas: DEF_GAS,
        args: {},
      };

      switch (props.methodName) {
        case 'deposit':
          options.args = {
            near_amount: value,
          };
          options.attachedDeposit = attachedDeposit;
          break;
        case 'deposit_on_validator':
          options.args = {
            near_amount: value,
            validator_account_id: props.validatorId,
          };
          options.attachedDeposit = attachedDeposit;
          break;
        case 'delayed_withdraw_from_validator':
          options.args = {
            near_amount: value,
            validator_account_id: props.validatorId,
          };
          options.attachedDeposit = value;
          break;
        case 'instant_withdraw':
          options.args = {
            token_amount: value,
          };
          break;
        case 'delayed_withdraw':
          options.args = {
            token_amount: value,
          };
          options.attachedDeposit = utils.format.parseNearAmount(
            props.attDepos,
          );
          break;
        case 'take_delayed_withdrawal':
          // options.args = {
          //   delayed_withdrawal_account_id: value,
          // };
          break;
        default:
      }

      try {
        return await walletConnection.account().functionCall(options);
      } catch (e) {
        // handleError(e);
        // const error = String(e).match(/Smart contract panicked:\s*([\w+\s]+.)/);
        // ToastError(error?.[1]);
      }
    },
    [contractId, initialNear],
  );

  const functionView = useCallback(
    async (methodName: ViewMethods, elem?: string) => {
      const { walletConnection } = await initialNear();

      const options: ViewFunctionCallOptions = {
        contractId: contractId,
        methodName: methodName,
        args: {},
      };

      switch (methodName) {
        case 'get_account_balance':
        case 'get_investor_investment':
        case 'get_delayed_withdrawal_details':
        case 'get_full':
          options.args = {
            account_id: elem,
          };
          break;
        case 'get_storage_staking_price':
        case 'get_total_token_supply':
        case 'get_fund':
        case 'get_validator_registry':
        case 'get_current_epoch_height':
          break;
        case 'can_take_delayed_withdrawal':
          options.args = {
            delayed_withdrawal_account_id: elem,
          };
          break;
        default:
      }

      // try {
      //   return await walletConnection.account().viewFunctionV2(options);
      // } catch (e) {
      //   console.error(e);
      // }

      return await walletConnection.account().viewFunctionV2(options);
    },
    [contractId, initialNear],
  );

  // TODO change methods
  // const deposit = useCallback(
  //   async (value: string) => {
  //     const { contract } = await initialNear();
  //
  //     await contract.deposit?.(
  //       { amount: utils.format.parseNearAmount(value) },
  //       DEF_GAS,
  //       utils.format.parseNearAmount(value) ?? '',
  //     );
  //   },
  //   [initialNear],
  // );
  //
  // const depositOnValidator = useCallback(
  //   async (value: string, validatorId: string) => {
  //     const { contract } = await initialNear();
  //
  //     await contract.deposit_on_validator?.(
  //       {
  //         near_amount: utils.format.parseNearAmount(value),
  //         validator_account_id: validatorId,
  //       },
  //       DEF_GAS,
  //       utils.format.parseNearAmount(String(Number(value) + 1)) ?? '0',
  //     );
  //   },
  //   [initialNear],
  // );
  //
  // const instantWithdraw = useCallback(
  //   async (value: string) => {
  //     const { walletConnection, contract_id } = await initialNear();
  //
  //     try {
  //       // return await contract.instant_withdraw?.(
  //       //   {
  //       //     token_amount: utils.format.parseNearAmount(value),
  //       //   },
  //       //   DEF_GAS,
  //       // );
  //       const a = await walletConnection.account().functionCall({
  //         contractId: contract_id,
  //         methodName: 'instant_withdraw',
  //         args: {
  //           token_amount: utils.format.parseNearAmount(value),
  //         },
  //         gas: DEF_GAS,
  //       });
  //
  //       return a;
  //     } catch (e) {
  //       console.log(e);
  //     }
  //   },
  //   [initialNear],
  // );
  //
  // const delayWithdraw = useCallback(
  //   async (value: string) => {
  //     const { contract } = await initialNear();
  //
  //     try {
  //       await contract.delayed_withdraw?.(
  //         { token_amount: utils.format.parseNearAmount(value) },
  //         DEF_GAS,
  //         utils.format.parseNearAmount(value) ?? '',
  //       );
  //     } catch (e) {
  //       console.log(e);
  //     }
  //   },
  //   [initialNear],
  // );
  //
  // const delayWithdrawFromValidator = useCallback(
  //   async (value: string, validatorId: string) => {
  //     const { contract } = await initialNear();
  //
  //     await contract.delayed_withdraw_from_validator?.(
  //       {
  //         near_amount: utils.format.parseNearAmount(value),
  //         validator_account_id: validatorId,
  //       },
  //       DEF_GAS,
  //       utils.format.parseNearAmount(value) ?? '',
  //     );
  //   },
  //   [initialNear],
  // );

  // TODO view methods
  // const getTokenAccountBalance = useCallback(
  //   async (accountId: string) => {
  //     const { contract } = await initialNear();
  //
  //     try {
  //       return await contract.get_account_balance?.({ account_id: accountId });
  //     } catch (e) {
  //       console.log(e);
  //       // ToastError();
  //     }
  //   },
  //   [initialNear],
  // );
  //
  // const getManagementFoundAmount = useCallback(async () => {
  //   const { contract } = await initialNear();
  //
  //   try {
  //     return await contract.get_management_fund_amount?.();
  //   } catch (e) {
  //     console.log(e);
  //   }
  // }, [initialNear]);
  //
  // const getTotalTokenSupply = useCallback(async () => {
  //   const { contract } = await initialNear();
  //   try {
  //     return await contract.get_total_token_supply?.();
  //   } catch (e) {
  //     console.log(e);
  //   }
  // }, [initialNear]);
  //
  // const isAccountRegistered = useCallback(
  //   async (accountId: string) => {
  //     const { contract } = await initialNear();
  //
  //     try {
  //       return await contract.is_account_registered?.({
  //         account_id: accountId,
  //       });
  //     } catch (e) {
  //       console.log(e);
  //     }
  //   },
  //   [initialNear],
  // );
  //
  // const getStorageStakingPrice = useCallback(async () => {
  //   const { contract } = await initialNear();
  //
  //   try {
  //     return await contract.get_storage_staking_price?.();
  //   } catch (e) {
  //     console.log(e);
  //   }
  // }, [initialNear]);
  //
  // const getAvailableForStakingBalance = useCallback(async () => {
  //   const { contract } = await initialNear();
  //
  //   try {
  //     return await contract.get_available_for_staking_balance?.();
  //   } catch (e) {
  //     console.log(e);
  //   }
  // }, [initialNear]);
  //
  // const getManagementFund = useCallback(async () => {
  //   const { contract } = await initialNear();
  //
  //   try {
  //     return await contract.get_management_fund?.();
  //   } catch (e) {
  //     console.log(e);
  //   }
  // }, [initialNear]);
  //
  // const getInvestor = useCallback(
  //   async (accountId: string) => {
  //     const { contract } = await initialNear();
  //
  //     try {
  //       return await contract.is_investor?.({ account_id: accountId });
  //     } catch (e) {
  //       console.log(e);
  //     }
  //   },
  //   [initialNear],
  // );
  //
  // const canTakeDelayedWithdrawal = useCallback(
  //   async (accountId: string) => {
  //     const { contract } = await initialNear();
  //
  //     try {
  //       return await contract.can_take_delayed_withdrawal?.({
  //         delayed_withdrawal_account_id: accountId,
  //       });
  //     } catch (e) {
  //       console.log(e);
  //     }
  //   },
  //   [initialNear],
  // );
  //
  // const getInvestorInvestments = useCallback(
  //   async (accountId: string) => {
  //     const { contract } = await initialNear();
  //
  //     try {
  //       return await contract.get_investor_investment_info?.({
  //         account_id: accountId,
  //       });
  //     } catch (e) {
  //       console.log(e);
  //     }
  //   },
  //   [initialNear],
  // );
  //
  // const getValidatorInfo = useCallback(async () => {
  //   const { contract } = await initialNear();
  //
  //   try {
  //     return await contract.get_validator_info_registry?.();
  //   } catch (e) {
  //     console.log(e);
  //   }
  // }, [initialNear]);

  return {
    // deposit,
    // depositOnValidator,
    // instantWithdraw,
    // delayWithdraw,
    // delayWithdrawFromValidator,
    // getTokenAccountBalance,
    // getManagementFoundAmount,
    // getTotalTokenSupply,
    // isAccountRegistered,
    // getStorageStakingPrice,
    // getAvailableForStakingBalance,
    // getInvestor,
    // canTakeDelayedWithdrawal,
    // getInvestorInvestments,
    // getValidatorInfo,
    // getManagementFund,
    functionCall,
    functionView,
  };
};

export default useContractMethods;
