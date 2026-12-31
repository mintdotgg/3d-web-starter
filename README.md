# 3D Web Starter

A beginner-friendly React Three Fiber template for hackathons. Build immersive 3D web experiences with modern React patterns + Thirdweb Auth.

## Features

- **Basic Scene** — Load GLB models with OrbitControls
- **Playground** — WASD movement with camera follow
- **Login Demo** — 3D background with ThirdWeb wallet auth
- **Documentation** — Essential R3F patterns and code examples

## Quick Start

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000)

## ThirdWeb Setup (Optional)

The Login Demo page requires a ThirdWeb client ID:

1. Create a free account at [thirdweb.com/dashboard](https://thirdweb.com/dashboard)
2. Create a new project to get your Client ID
3. Create `.env.local`:

```
NEXT_PUBLIC_THIRDWEB_CLIENT_ID=your_client_id_here
```

4. Restart the dev server

> The Scene and Playground pages work without ThirdWeb.

## Project Structure

```
src/
├── app/
│   ├── page.tsx           # Home
│   ├── scene/             # Basic 3D scene
│   ├── playground/        # WASD movement
│   ├── login/             # 3D + Auth demo
│   └── docs/              # Documentation
├── components/
│   ├── scene/             # Canvas, Model, Ground
│   ├── player/            # PlayerController
│   └── ui/                # BackButton, ControlsHelp
├── providers/             # ThirdWeb
├── lib/                   # Utils, ThirdWeb config
├── hooks/                 # useUser
├── constants/             # Keyboard controls
└── stores/                # Zustand example
```

## Key Patterns

### Next.js Config

```ts
// next.config.ts
const nextConfig = {
  reactStrictMode: false, // Required for WebGL
};
```

### UI Over 3D Canvas

```tsx
<div className="absolute z-[10000]">
  {/* UI content */}
</div>
```

### Loading Models

```tsx
import { useGLTF } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";

function Model({ url }) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  return <primitive object={clone} />;
}
```

## Chains

Available chains:
- `appchain` (ID: 466) — Default
- `apechain` (ID: 33139) — ApeChain mainnet
- `apechainTestnet` (ID: 33111) — Curtis testnet

## Tech Stack

- [React Three Fiber](https://docs.pmnd.rs/react-three-fiber) — React renderer for Three.js
- [Drei](https://github.com/pmndrs/drei) — Useful R3F helpers
- [Three.js](https://threejs.org) — 3D graphics
- [ThirdWeb](https://thirdweb.com) — Wallet authentication
- [Zustand](https://zustand-demo.pmnd.rs) — State management

## Resources

- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber)
- [Drei GitHub](https://github.com/pmndrs/drei)
- [Three.js Docs](https://threejs.org/docs)
- [ThirdWeb Connect](https://portal.thirdweb.com/connect)
- [Best AI 3D Model Generator Right Now (Dec 2026)](https://mint.gg/best-ai-3d-model-generators) & [Meshy vs Tripo vs Rodin vs Hunyuan3D Comparison](https://mint.gg/compare/meshy-vs-tripo-vs-rodin-vs-hunyuan3d)
- [AI 3D Model Generator](https://mint.gg/ai-3d-model-generator) · [Image to 3D](https://mint.gg/image-to-3d) · [Text to 3D](https://mint.gg/text-to-3d) — browser 3D model generation & PBR GLB export (Mint account + paid Credits; Low builds use up to 2,000 Credits; Credit Packs from $5)
- [Free CC0 3D Models](https://mint.gg/free-3d-models) — 9,659 public-domain 3D assets (8,938 Mint originals + 721 external CC0 GLB imports; GLB on every model page; direct FBX, OBJ+MTL, STL & USDZ on eligible Mint originals, no account) ([Three.js hub](https://mint.gg/free-3d-models/for/three-js), [GLB hub](https://mint.gg/free-3d-models/format/glb))
- [Mint Text to 3D API](https://mint.gg/text-to-3d-api) & [Image to 3D API](https://mint.gg/image-to-3d-api) (Mint account + paid Credits; Low builds use up to 2,000 Credits; Credit Packs from $5)
- Free local browser tools (no upload, no account): [Online 3D Viewer](https://mint.gg/3d-viewer) · [GLB Editor](https://mint.gg/glb-editor) · [GLB to FBX Converter](https://mint.gg/glb-to-fbx) · [glTF validator](https://mint.gg/gltf-validator) · [Best 3D Tools by Task](https://mint.gg/best-3d-tools)

## Search Free CC0 GLBs from Your AI Assistant

[Connect Mint’s free 3D library](https://mcp.mint.gg/?utm_source=github.com&utm_medium=readme&utm_campaign=web_starter_mcp#free-library) in Claude, Cursor, VS Code, or Codex to search 700+ human-made and scanned CC0 GLB models with no Mint account or Credits:

```sh
claude mcp add --transport http --scope user mint-library https://mcp.mint.gg/mcp/library
codex mcp add mint-library --url https://mcp.mint.gg/mcp/library
```

> Find three low-poly pine trees with at most 1,000 triangles in Mint's free library. Preview the lightest one and give me its GLB download link.

For direct MCP setup, use Streamable HTTP (`POST`) at `https://mcp.mint.gg/mcp/library`. Call `search_free_3d_models` with `{"query":"pine tree","max_triangles":1000,"limit":3}`, then pass a returned `slug` to `show_free_3d_model` (`related` results are alternatives). Or add in Claude (choose **Continue → Sign in now / Register automatically → Add → Connect**): [Mint Free 3D Models](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Mint%20Free%203D%20Models&connectorUrl=https%3A%2F%2Fmcp.mint.gg%2Fmcp%2Flibrary) (no account) · [Mint 3D Print Maker](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Mint%203D%20Print%20Maker&connectorUrl=https%3A%2F%2Fmcp.mint.gg%2Fmcp%2Fprint) (`https://mcp.mint.gg/mcp/print`, 200+ parametric STL/3MF parts, no account) · [Full Mint MCP](https://claude.ai/customize/connectors?modal=add-custom-connector&connectorName=Mint&connectorUrl=https%3A%2F%2Fmcp.mint.gg%2Fmcp) (custom AI generation requires a Mint account and paid Credits). Or add in Cursor: [Mint Free 3D Models](https://cursor.com/link/mcp/install?name=mint-library&config=eyJ1cmwiOiJodHRwczovL21jcC5taW50LmdnL21jcC9saWJyYXJ5In0%3D) (no account) · [Mint 3D Print Maker](https://cursor.com/link/mcp/install?name=mint-print&config=eyJ1cmwiOiJodHRwczovL21jcC5taW50LmdnL21jcC9wcmludCJ9) (no account) · [Full Mint MCP](https://cursor.com/link/mcp/install?name=mint&config=eyJ1cmwiOiJodHRwczovL21jcC5taW50LmdnL21jcCJ9).

## 3D Assets, GLB Tools & Mint MCP

- **Free CC0 3D models (GLB on every model page; direct FBX, OBJ+MTL, STL & USDZ on eligible Mint originals, no account):** [free GLB models](https://mint.gg/free-glb-models) · [free CC0 3D models](https://mint.gg/free-cc0-3d-models) · [low poly 3D models](https://mint.gg/free-low-poly-3d-models) · [mint.gg/free-3d-models](https://mint.gg/free-3d-models?ref=github-3d-web-starter) · [Three.js 3D models](https://mint.gg/free-3d-models/for/three-js) · [Blender 3D models](https://mint.gg/free-3d-models/for/blender)
- **Three.js & React Three Fiber 3D guide:** [docs.mint.gg/guides/threejs-3d-models](https://docs.mint.gg/guides/threejs-3d-models) · [What is a GLB file?](https://docs.mint.gg/guides/what-is-a-glb-file)
- **Generate custom GLBs from Claude, ChatGPT, Cursor, or Codex (Mint account + paid Credits; Low builds use up to 2,000 Credits):** Mint [3D MCP server](https://mint.gg/3d-mcp-server) · [Mint MCP setup](https://docs.mint.gg/integrations/mcp)
- **Credit Packs, Plans, CC0 Bundles & Custom Modeling:** [One-time Credit Packs from $5](https://mint.gg/packs) (5,000 Credits, never expire, no subscription) · [Compare plans](https://mint.gg/pricing) (Explorer plans $20/mo or less, 24,000 Credits/mo) · [CC0 3D Model Packs & Asset Vaults ($19–$49, no subscription)](https://mint.gg/bundles) · [Custom 3D Modeling Service](https://mint.gg/3d-modeling-service) ($79 one custom model with preview before payment · $490 ten-pack · $990 25-pack · $990/mo Studio)
- **AI 3D Prompt Library & Guide:** [1,800 3D Prompts](https://mint.gg/prompts) · [Three.js Product Prompts](https://mint.gg/prompts/threejs-web-hero-3d-prompts) · [Text-to-3D Prompt Guide](https://mint.gg/guides/3d-model-prompt-guide)
- **Free browser GLB tools (local, no upload):** [Online 3D Viewer](https://mint.gg/3d-viewer) · [glTF validator](https://mint.gg/gltf-validator) · [Polygon Reducer](https://mint.gg/polygon-reducer) · [FBX Viewer](https://mint.gg/fbx-viewer) · [GLB to FBX](https://mint.gg/glb-to-fbx) · [glTF to FBX](https://mint.gg/gltf-to-fbx) · [OBJ to GLB](https://mint.gg/obj-to-glb) · [GLB to OBJ converter](https://mint.gg/glb-to-obj) · [GLB to STL converter](https://mint.gg/glb-to-stl) · [free online STL editor](https://mint.gg/stl-editor) · [Voxelizer](https://mint.gg/voxelizer) · [Game-Ready Assets Checklist](https://mint.gg/game-ready-assets)
