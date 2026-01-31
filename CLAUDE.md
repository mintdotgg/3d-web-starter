# 3D Web Starter

A beginner-friendly React Three Fiber template for hackathons.

## Package Manager

This project uses **pnpm**:

```bash
pnpm install
pnpm dev
pnpm build
```

## Project Structure

```
src/
├── app/                    # Next.js app router pages
│   ├── page.tsx           # Home (2D landing)
│   ├── scene/             # Basic 3D with OrbitControls
│   ├── playground/        # WASD movement demo
│   ├── login/             # 3D + ThirdWeb auth
│   └── docs/              # Documentation
├── components/
│   ├── scene/             # 3D components (Canvas, Model, Ground)
│   ├── player/            # PlayerController
│   └── ui/                # UI components (BackButton, ControlsHelp)
├── providers/             # ThirdWeb provider
├── lib/                   # Utilities, ThirdWeb config
├── hooks/                 # useUser hook
├── constants/             # Keyboard control mappings
└── stores/                # Zustand store example
```

## Critical Patterns

### React Strict Mode

WebGL requires strict mode disabled:

```ts
// next.config.ts
const nextConfig = {
  reactStrictMode: false, // Required for WebGL
};
```

### Z-Index for UI Over 3D

The 3D canvas has high z-index. UI overlays need `z-[10000]` or higher:

```tsx
<div className="absolute z-[10000]">
  {/* UI content */}
</div>
```

### Model Loading

Always clone scenes for multiple animated instances:

```tsx
const { scene } = useGLTF(url);
const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
return <primitive object={clone} />;
```

### Keyboard Controls

Wrap Canvas with KeyboardControls, read with useKeyboardControls:

```tsx
<KeyboardControls map={KEYBOARD_MAP}>
  <Canvas>...</Canvas>
</KeyboardControls>
```

## ThirdWeb & Chains

- Client config in `src/lib/thirdweb.ts`
- Requires `NEXT_PUBLIC_THIRDWEB_CLIENT_ID` in `.env.local`
- Login page gracefully handles missing client ID

**Available chains:**
- `appchain` (ID: 466) - Default
- `apechain` (ID: 33139) - ApeChain mainnet
- `apechainTestnet` (ID: 33111) - ApeChain Curtis testnet

To switch chains, update `CHAIN` export in `src/lib/thirdweb.ts`

## Design System

- **Font**: Space Grotesk (sans), Geist Mono (mono)
- **Colors**: oklch neutral gray theme defined in globals.css
- **Cards**: `bg-card rounded-xl border border-border`
- **Text**: `text-white` primary, `text-white/50` secondary
- **Overlays**: `bg-black/40 backdrop-blur-sm rounded-xl`

## Adding New Pages

1. Create folder in `src/app/`
2. Add `page.tsx` with `"use client"` if using R3F
3. Use `SceneCanvas` component for 3D scenes
4. Add `BackButton` for navigation
5. Use `z-[10000]` for UI overlays
