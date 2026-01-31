import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function DocsPage() {
  return (
    <div className="h-full overflow-auto">
      <div className="max-w-3xl mx-auto px-6 py-12">
        {/* Header */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back
        </Link>

        <h1 className="text-3xl font-semibold tracking-tight mb-2">
          Documentation
        </h1>
        <p className="text-white/50 mb-12">
          Essential patterns for building 3D web experiences with React Three Fiber.
        </p>

        {/* Sections */}
        <div className="space-y-12">
          <Section title="React Three Fiber">
            <p>
              React Three Fiber (R3F) is a React renderer for Three.js. Build 3D
              scenes declaratively using React components.
            </p>
            <CodeBlock>{`// Declarative 3D with React
<Canvas>
  <mesh>
    <boxGeometry />
    <meshStandardMaterial color="hotpink" />
  </mesh>
</Canvas>`}</CodeBlock>
          </Section>

          <Section title="Drei Helpers">
            <p>
              Drei provides ready-made components for common 3D patterns. Import
              what you need.
            </p>
            <CodeBlock>{`import {
  OrbitControls,    // Camera controls
  useGLTF,          // Load 3D models
  KeyboardControls, // Keyboard input
  Environment,      // HDR lighting
} from "@react-three/drei";`}</CodeBlock>
          </Section>

          <Section title="Canvas Setup">
            <p>
              The Canvas component is your 3D viewport. Configure shadows,
              camera, and lighting.
            </p>
            <CodeBlock>{`<Canvas shadows camera={{ position: [0, 5, 10], fov: 50 }}>
  <ambientLight intensity={0.5} />
  <directionalLight position={[10, 10, 5]} castShadow />

  {/* Your 3D content */}
</Canvas>`}</CodeBlock>
          </Section>

          <Section title="Loading Models">
            <p>
              Use useGLTF to load .glb files. Clone with SkeletonUtils for
              multiple animated instances.
            </p>
            <CodeBlock>{`import { useGLTF } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";

function Model({ url }) {
  const { scene } = useGLTF(url);
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);

  return <primitive object={clone} />;
}`}</CodeBlock>
          </Section>

          <Section title="Keyboard Controls">
            <p>
              Drei&apos;s KeyboardControls provides clean keyboard input handling.
            </p>
            <CodeBlock>{`const KEYBOARD_MAP = [
  { name: "forward", keys: ["KeyW", "ArrowUp"] },
  { name: "backward", keys: ["KeyS", "ArrowDown"] },
];

// Wrap Canvas
<KeyboardControls map={KEYBOARD_MAP}>
  <Canvas>...</Canvas>
</KeyboardControls>

// Read in component
const [, getKeys] = useKeyboardControls();
useFrame(() => {
  const { forward } = getKeys();
});`}</CodeBlock>
          </Section>

          <Section title="Animation Loop">
            <p>
              useFrame runs every frame (60fps). Use it for animations and
              continuous updates.
            </p>
            <CodeBlock>{`function SpinningCube() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    meshRef.current.rotation.y += delta;
  });

  return (
    <mesh ref={meshRef}>
      <boxGeometry />
      <meshStandardMaterial color="orange" />
    </mesh>
  );
}`}</CodeBlock>
          </Section>

          <Section title="ThirdWeb Auth">
            <p>
              ThirdWeb provides wallet authentication with social login. Users
              sign in with Google or email.
            </p>
            <CodeBlock>{`import { createThirdwebClient } from "thirdweb";
import { inAppWallet } from "thirdweb/wallets";

const client = createThirdwebClient({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID,
});

const wallets = [
  inAppWallet({
    auth: { options: ["google", "email"] },
    smartAccount: { chain: base, sponsorGas: true },
  }),
];`}</CodeBlock>
          </Section>

          {/* Tips */}
          <Section title="Tips">
            <ul className="space-y-3">
              <Tip>
                Set <Code>reactStrictMode: false</Code> in next.config.ts to
                prevent WebGL issues.
              </Tip>
              <Tip>
                Use <Code>z-[10000]</Code> or higher for UI overlays on 3D
                canvas.
              </Tip>
              <Tip>
                Wrap async components (model loaders) in{" "}
                <Code>{"<Suspense>"}</Code>.
              </Tip>
              <Tip>Use Drei helpers instead of raw Three.js when possible.</Tip>
              <Tip>
                Clone scenes with SkeletonUtils for multiple animated
                characters.
              </Tip>
            </ul>
          </Section>

          {/* Resources */}
          <Section title="Resources">
            <div className="grid gap-2">
              <ResourceLink
                href="https://docs.pmnd.rs/react-three-fiber"
                label="React Three Fiber Docs"
              />
              <ResourceLink
                href="https://github.com/pmndrs/drei"
                label="Drei GitHub"
              />
              <ResourceLink
                href="https://threejs.org/docs"
                label="Three.js Docs"
              />
              <ResourceLink
                href="https://portal.thirdweb.com/connect"
                label="ThirdWeb Connect"
              />
            </div>
          </Section>
        </div>
      </div>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section>
      <h2 className="text-lg font-medium mb-4">{title}</h2>
      <div className="text-white/60 space-y-4">{children}</div>
    </section>
  );
}

function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="p-4 bg-card rounded-xl border border-border overflow-x-auto">
      <code className="text-sm font-mono text-white/70">{children}</code>
    </pre>
  );
}

function Code({ children }: { children: React.ReactNode }) {
  return (
    <code className="px-1.5 py-0.5 bg-white/5 rounded text-sm font-mono text-white/80">
      {children}
    </code>
  );
}

function Tip({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex gap-3 text-sm">
      <span className="text-white/30">•</span>
      <span>{children}</span>
    </li>
  );
}

function ResourceLink({ href, label }: { href: string; label: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center gap-2 p-3 bg-card rounded-lg border border-border hover:border-white/20 transition-colors group"
    >
      <span className="text-sm text-white/70 group-hover:text-white transition-colors">
        {label}
      </span>
      <ExternalLink className="w-3.5 h-3.5 text-white/30 group-hover:text-white/50 transition-colors" />
    </a>
  );
}
