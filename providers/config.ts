import { NearConfig } from 'near-api-js/lib/near';

interface INearConfig extends NearConfig {
  CONTRACT_NAME: string;
}

const CONTRACT_NAME =
  process.env.CONTRACT_NAME || 'wallet-example'; /* TODO: fill this in! */

const getConfig = (network: string): INearConfig => {
  switch (network) {
    case 'production':
    case 'mainnet':
      return {
        networkId: 'mainnet',
        nodeUrl: 'https://rpc.mainnet.near.org',
        walletUrl: 'https://wallet.near.org',
        CONTRACT_NAME,
        helperUrl: 'https://helper.mainnet.near.org',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      };
    case 'development':
    case 'testnet':
      return {
        networkId: 'testnet',
        nodeUrl: 'https://rpc.testnet.near.org',
        walletUrl: 'https://wallet.testnet.near.org',
        helperUrl: 'https://helper.testnet.near.org',
        CONTRACT_NAME,
        // explorerUrl: 'https://explorer.testnet.near.org',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      };
    default:
      return {
        networkId: 'testnet',
        nodeUrl: 'https://rpc.testnet.near.org',
        walletUrl: 'https://wallet.testnet.near.org',
        helperUrl: 'https://helper.testnet.near.org',
        CONTRACT_NAME,
        // explorerUrl: 'https://explorer.testnet.near.org',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
      };
  }
};

export default getConfig;
