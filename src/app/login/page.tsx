"use client";

import { ConnectButton } from "thirdweb/react";
import { OrbitControls } from "@react-three/drei";
import { SceneCanvas } from "@/components/scene/scene-canvas";
import { Model } from "@/components/scene/model";
import { Ground } from "@/components/scene/ground";
import { BackButton } from "@/components/ui/back-button";
import { thirdwebClient, wallets, walletTheme, CHAIN } from "@/lib/thirdweb";
import { useUser } from "@/hooks/use-user";

/**
 * Login Demo - 3D Scene with ThirdWeb Authentication
 *
 * Demonstrates combining 3D visuals with wallet authentication.
 * Social login options (Google, email) with gasless transactions.
 */
export default function LoginPage() {
  const { isLoggedIn, address } = useUser();

  return (
    <div className="h-screen w-screen relative">
      {/* 3D Background Scene */}
      <SceneCanvas camera={{ position: [0, 2, 6], fov: 50 }}>
        <OrbitControls
          enablePan={false}
          enableZoom={false}
          autoRotate
          autoRotateSpeed={0.5}
          target={[0, 1, 0]}
        />
        <Model url="/models/MellowPeach.glb" scale={1} position={[0, 0, 0]} />
        <Ground />
      </SceneCanvas>

      {/* UI Overlay */}
      <div className="absolute inset-0 pointer-events-none z-[10000]">
        <div className="absolute top-4 left-4 pointer-events-auto">
          <BackButton />
        </div>

        {/* Login Card */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full max-w-sm mx-4 p-8 bg-black/60 backdrop-blur-xl rounded-2xl border border-white/10 pointer-events-auto">
            <div className="text-center mb-6">
              <h1 className="text-2xl font-semibold text-white">
                {isLoggedIn ? "Connected" : "Welcome"}
              </h1>
              <p className="text-white/50 text-sm mt-2">
                {isLoggedIn
                  ? "You're signed in and ready to build."
                  : "Sign in with Google or email to continue."}
              </p>
            </div>

            {isLoggedIn && address && (
              <div className="mb-6 p-3 bg-white/5 rounded-lg">
                <p className="text-xs text-white/40 mb-1">Wallet Address</p>
                <p className="text-sm font-mono text-white/70 truncate">
                  {address}
                </p>
              </div>
            )}

            {/* ThirdWeb Connect Button */}
            {thirdwebClient ? (
              <ConnectButton
                client={thirdwebClient}
                wallets={wallets}
                chain={CHAIN}
                theme={walletTheme}
                connectButton={{
                  label: "Sign In",
                  style: {
                    width: "100%",
                    height: "44px",
                    fontSize: "14px",
                    fontWeight: "500",
                    borderRadius: "10px",
                  },
                }}
                connectModal={{
                  title: "Sign In",
                  size: "compact",
                }}
              />
            ) : (
              <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
                <p className="text-sm font-medium text-amber-200/90">
                  ThirdWeb not configured
                </p>
                <p className="text-xs text-white/50 mt-1">
                  Add NEXT_PUBLIC_THIRDWEB_CLIENT_ID to .env.local
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
