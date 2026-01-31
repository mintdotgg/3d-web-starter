import { createThirdwebClient, type ThirdwebClient } from "thirdweb";
import { defineChain } from "thirdweb/chains";
import { darkTheme } from "thirdweb/react";
import { inAppWallet, type Wallet } from "thirdweb/wallets";

// ThirdWeb client - get your client ID from https://thirdweb.com/dashboard
function getThirdwebClient(): ThirdwebClient | null {
  const clientId = process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID;
  if (!clientId) {
    return null;
  }
  return createThirdwebClient({ clientId });
}

export const thirdwebClient = getThirdwebClient();

// =============================================================================
// CHAINS
// =============================================================================

// AppChain 
export const appchain = defineChain({
  id: 466,
  name: "Appchain",
  rpc: "https://rpc.appchain.xyz/http",
  blockExplorers: [
    {
      name: "Appchain Explorer",
      url: "https://explorer.appchain.xyz",
    },
  ],
});

// ApeChain 
// Docs: https://docs.apechain.com
export const apechain = defineChain({
  id: 33139,
  name: "ApeChain",
  nativeCurrency: {
    name: "ApeCoin",
    symbol: "APE",
    decimals: 18,
  },
  rpc: "https://rpc.apechain.com/http",
  blockExplorers: [
    {
      name: "ApeScan",
      url: "https://apescan.io",
    },
  ],
});

// ApeChain Testnet (Curtis)
export const apechainTestnet = defineChain({
  id: 33111,
  name: "ApeChain Curtis",
  nativeCurrency: {
    name: "ApeCoin",
    symbol: "APE",
    decimals: 18,
  },
  rpc: "https://curtis.rpc.caldera.xyz/http",
  testnet: true,
  blockExplorers: [
    {
      name: "ApeScan Curtis",
      url: "https://curtis.apescan.io",
    },
  ],
});

export const CHAIN = appchain;

// =============================================================================
// WALLETS
// =============================================================================

// Wallet options - social auth (Google, email)
export const wallets: Wallet[] = [
  inAppWallet({
    auth: {
      options: ["google", "email", "wallet"],
    },
    smartAccount: {
      chain: CHAIN,
      sponsorGas: true, // Gasless transactions!
    },
  }),
];

// =============================================================================
// THEME
// =============================================================================

// Dark theme for the wallet modal
export const walletTheme = darkTheme({
  colors: {
    modalBg: "rgba(20, 20, 20, 0.95)",
    modalOverlayBg: "rgba(0, 0, 0, 0.5)",
    separatorLine: "rgba(255, 255, 255, 0.2)",
    borderColor: "rgba(255, 255, 255, 0.2)",
    primaryText: "#ffffff",
    secondaryText: "rgba(255, 255, 255, 0.7)",
    accentText: "#ffffff",
    primaryButtonBg: "#3b82f6",
    primaryButtonText: "#ffffff",
    secondaryButtonBg: "rgba(255, 255, 255, 0.1)",
    secondaryButtonText: "#ffffff",
    connectedButtonBg: "rgba(255, 255, 255, 0.1)",
    connectedButtonBgHover: "rgba(255, 255, 255, 0.2)",
    skeletonBg: "rgba(255, 255, 255, 0.1)",
  },
});
