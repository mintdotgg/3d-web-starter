"use client";

import { useActiveAccount, useActiveWallet } from "thirdweb/react";

/**
 * Custom hook for accessing user authentication state
 * Uses ThirdWeb's in-app wallet for social auth (Google, email)
 */
export function useUser() {
  const account = useActiveAccount();
  const wallet = useActiveWallet();

  return {
    // The connected wallet account (contains address)
    account,
    // The wallet instance
    wallet,
    // Convenience boolean for checking if user is logged in
    isLoggedIn: !!account,
    // User's wallet address
    address: account?.address,
  };
}
