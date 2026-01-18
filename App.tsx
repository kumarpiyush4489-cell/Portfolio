import React, { useState, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { ScrollControls } from '@react-three/drei';
import { World } from './components/World';
import { Overlay } from './components/Overlay';

const App: React.FC = () => {
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);

  return (
    <>
      <Overlay started={started} onStart={() => setStarted(true)} progress={progress} />
      <div className="w-full h-screen bg-black">
        <Canvas shadows dpr={[1, 2]}>
          <Suspense fallback={null}>
            {started && (
              <ScrollControls pages={8} damping={0.3}>
                <World setProgress={setProgress} />
              </ScrollControls>
            )}
            {/* Ambient background visual if not started */}
            {!started && (
                <group>
                    <ambientLight intensity={0.5} />
                    <pointLight position={[10, 10, 10]} color="orange" />
                     <mesh rotation={[0.5, 0.5, 0]}>
                        <boxGeometry args={[2, 2, 2]} />
                        <meshStandardMaterial color="#ff6b6b" wireframe />
                    </mesh>
                </group>
            )}
          </Suspense>
        </Canvas>
      </div>
    </>
  );
};

export default App;