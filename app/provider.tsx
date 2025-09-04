'use client';

import {PrivyProvider} from '@privy-io/react-auth';
import { baseSepolia, sepolia } from 'viem/chains';
import {SmartWalletsProvider} from '@privy-io/react-auth/smart-wallets';


export default function Providers({children}: {children: React.ReactNode}) {
  return (
    <PrivyProvider
    //   appId="cmf48pw8100b8k10cdm0to6bm"
    appId={process.env.NEXT_PUBLIC_PRIVY_APPID as string}
      clientId={process.env.NEXT_PUBLIC_PRIVY_CLIENTID as string}
    //   clientId="client-WY6QXD7F3PBmP863bY8txA71TUziRDF2vWBm46kHGAeWS"
      config={{
        // Create embedded wallets for users who don't have a wallet
        embeddedWallets: {
          ethereum: {
            createOnLogin: 'users-without-wallets'
          }
        },
        defaultChain: baseSepolia,
        supportedChains: [baseSepolia, sepolia]
      }}
    >
      <SmartWalletsProvider>{children}</SmartWalletsProvider>
    </PrivyProvider>
  );
}