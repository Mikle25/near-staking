import { FC } from 'react';

import ModalProvider from './modals';
import ThemeProvider, { ThemeName } from './theme';
import { WalletConnectProvider } from './connect';
import WalletProvider from './wallet';
import { EnvConfig } from '../types';
import { StatisticProvider } from './stats';

type Props = {
  config: EnvConfig;
  cookiesAutoThemeScheme?: ThemeName;
  cookiesManualThemeScheme?: ThemeName;
};

const Providers: FC<Props> = ({
  cookiesAutoThemeScheme,
  cookiesManualThemeScheme,
  config,
  children,
}) => (
  <ThemeProvider
    cookiesAutoThemeScheme={cookiesAutoThemeScheme}
    cookiesManualThemeScheme={cookiesManualThemeScheme}
  >
    <WalletConnectProvider config={config}>
      <StatisticProvider config={config}>
        <WalletProvider>
          <ModalProvider>{children}</ModalProvider>
        </WalletProvider>
      </StatisticProvider>
    </WalletConnectProvider>
  </ThemeProvider>
);

export default Providers;

export * from './modals';
export * from './theme';
export * from './connect';
