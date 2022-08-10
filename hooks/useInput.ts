import { useFormik, FormikConfig, FormikValues } from 'formik';
import * as yup from 'yup';

interface UseInputProps extends FormikConfig<FormikValues> {
  balance: string;
  walletConnected: boolean;
}

export const useInput = (props: UseInputProps): FormikValues => {
  const { balance, walletConnected } = props;

  const validationSchema = yup.object().shape({
    amount: yup
      .number()
      .test(
        'walletConnected',
        'Please connect your wallet',
        () => walletConnected,
      )
      .required('Amount is required')
      .typeError('Amount must be a number')
      .test(
        'notNegative',
        'Amount must not be negative',
        (amount) => Number(amount) >= 0,
      )
      .test(
        'isZero',
        'Amount must not be equal zero',
        (amount) => !!Number(amount),
      )
      .min(0.0001, `Amount should be 0.0001`)
      .test(
        'maxAmount',
        `Amount should be ${balance}`,
        (amount) => Number(amount) <= Number(balance),
      ),
  });

  return useFormik({
    validationSchema,
    validateOnMount: false,
    validateOnBlur: false,
    validateOnChange: true,
    enableReinitialize: true,
    ...props,
  });
};
