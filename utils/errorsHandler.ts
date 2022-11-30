// import { ToastError } from '@lidofinance/lido-ui';

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export const handleError = (error: unknown) => {
  // const er = error.message.match(/^\w[^\n+]+./);

  // const format = er[0].match(/{[^\n]+}/g).toString();
  // const pars = JSON.parse(format);
  // console.log(error.message);

  // return ToastError(
  //   JSON.parse(error.message.replace(/^\w[^\n+]+./g, '')?.toString()).error,
  // );

  console.error(error);
};
