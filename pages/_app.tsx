import { memo } from 'react';
import NextApp, { AppProps, AppContext } from 'next/app';
import Providers from 'providers';
import getConfig from 'next/config';
import { CustomAppProps } from 'types';
// import { withCsp } from 'utils/withCsp';
import { Toastr } from 'components/toasts/toastContainer';
import TrxModal from 'components/modal';

const App = (props: AppProps): JSX.Element => {
  const { Component, pageProps } = props;

  return <Component {...pageProps} />;
};

const MemoApp = memo(App);

const AppWrapper = (props: CustomAppProps): JSX.Element => {
  const { config, ...rest } = props;

  return (
    <Providers config={config || {}}>
      <TrxModal />

      <Toastr
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        closeOnClick
        draggable={false}
      />
      <MemoApp {...rest} />
    </Providers>
  );
};

AppWrapper.getInitialProps = async (appContext: AppContext) => {
  const appProps = await NextApp.getInitialProps(appContext);
  const { publicRuntimeConfig } = getConfig();

  return { ...appProps, config: publicRuntimeConfig };
};

// TODO uncomment withCSP to deploy to Lido server
// export default process.env.NODE_ENV === 'development'
//   ? AppWrapper
//   : withCsp(AppWrapper);
export default AppWrapper;
