import { useConnection } from '../providers';
import { utils } from 'near-api-js';
import { useCallback } from 'react';
import {
  ChangeFunctionCallOptions,
  ViewFunctionCallOptions,
} from 'near-api-js/lib/account';
import { DEF_GAS } from '../utils';

const DEF_ATTACHED_DEPOSIT = '1';

type TFunctionCallProps = {
  methodName: SendMethods;
  value?: string;
  validatorId?: string;
  storagePrice?: number;
};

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
  | 'get_full'
  | 'get_full_for_account'
  | 'get_storage_staking_requested_coverage';

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
const useContractMethods = () => {
  const { initialNear, contractId } = useConnection();

  const functionCall = useCallback(
    async (props: TFunctionCallProps) => {
      const { walletConnection } = await initialNear();

      const value = utils.format.parseNearAmount(props.value);
      const calcValue = utils.format.parseNearAmount(
        String(Number(props.value) - Number(props.storagePrice)),
      );

      const delayStoragePrice =
        Number(props.storagePrice) <= 0
          ? DEF_ATTACHED_DEPOSIT
          : utils.format.parseNearAmount(String(props.storagePrice));

      const options: ChangeFunctionCallOptions = {
        contractId: contractId,
        methodName: props.methodName,
        gas: DEF_GAS,
        args: {},
      };

      switch (props.methodName) {
        case 'deposit':
          options.args = {
            near_amount: calcValue,
          };
          options.attachedDeposit = value;
          break;
        case 'deposit_on_validator':
          options.args = {
            near_amount: calcValue,
            validator_account_id: props.validatorId,
          };
          options.attachedDeposit = value;
          break;
        case 'delayed_withdraw_from_validator':
          options.args = {
            near_amount: value,
            validator_account_id: props.validatorId,
          };
          options.attachedDeposit = delayStoragePrice;
          break;
        case 'instant_withdraw':
          options.args = {
            token_amount: value,
          };
          options.attachedDeposit = DEF_ATTACHED_DEPOSIT;
          break;
        case 'delayed_withdraw':
          options.args = {
            token_amount: value,
          };
          options.attachedDeposit = delayStoragePrice;
          break;
        case 'take_delayed_withdrawal':
          options.attachedDeposit = DEF_ATTACHED_DEPOSIT;
          break;
        default:
      }

      return await walletConnection.account().functionCall(options);
      // try {
      //   return await walletConnection.account().functionCall(options);
      // } catch (e) {
      //   handleError(e);
      // }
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
        case 'get_full_for_account':
          options.args = {
            account_id: elem,
          };
          break;
        case 'get_storage_staking_price':
        case 'get_total_token_supply':
        case 'get_fund':
        case 'get_validator_registry':
        case 'get_current_epoch_height':
        case 'get_full':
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

  return {
    functionCall,
    functionView,
  };
};

export default useContractMethods;
