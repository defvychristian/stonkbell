// wagmi config — Base Sepolia (chain 84532) only.
// Connectors: injected wallets (MetaMask, etc.) + Coinbase Wallet.
// No WalletConnect unless VITE_WALLETCONNECT_PROJECT_ID is set.
// Read-only browsing works with no wallet connected at all.

import { http, createConfig } from 'wagmi'
import { baseSepolia } from 'wagmi/chains'
import { injected, coinbaseWallet } from 'wagmi/connectors'

const connectors = [
  injected(),
  coinbaseWallet({ appName: 'StonkBell', preference: 'all' }),
]

export const wagmiConfig = createConfig({
  chains: [baseSepolia],
  connectors,
  transports: {
    [baseSepolia.id]: http('https://sepolia.base.org'),
  },
  ssr: false,
})
