// import { ToastError } from '@lidofinance/lido-ui';

export const errorsAll = {
  epoch:
    'Transaction cannot be performed right now due to epoch changing process. Please try in few mins',
};

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export const handleError = (error: unknown) => {
  // const er = error.message.match(/^\w[^\n+]+./);

  // const format = er[0].match(/{[^\n]+}/g).toString();
  // const pars = JSON.parse(format);
  // console.log(JSON.parse(error.message.replace(/[^\n+]*.\)./, '')).error);

  // return ToastError(
  //   JSON.parse(error.message.replace(/^\w[^\n+]+./g, '')?.toString()).error,
  // );
  console.error(error);
};
