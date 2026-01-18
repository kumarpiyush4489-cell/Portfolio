import React, { useRef, useMemo } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Text, Float, Image, useScroll, Stars, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { RESUME_DATA, COLORS } from '../constants';

const FONT_URL = "https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff";

interface SectionTitleProps {
  position: [number, number, number];
  text: string;
  color?: string;
  scale?: number;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ position, text, color = "white", scale = 1 }) => (
  <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
    <Text
      font={FONT_URL}
      position={position}
      fontSize={3 * scale}
      color={color}
      anchorX="center"
      anchorY="middle"
      characters="abcdefghijklmnopqrstuvwxyz0123456789!"
    >
      {text}
      <meshStandardMaterial emissive={color} emissiveIntensity={2} toneMapped={false} />
    </Text>
  </Float>
);

interface InfoCardProps {
  position: [number, number, number];
  title: string;
  subtitle?: string;
  items?: string[];
  color: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ position, title, subtitle, items, color }) => {
  return (
    <group position={position}>
      {/* Back Panel */}
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={[12, 8]} />
        <meshStandardMaterial color="#000" transparent opacity={0.8} />
      </mesh>
      {/* Border */}
      <mesh position={[0, 0, -0.15]}>
        <planeGeometry args={[12.2, 8.2]} />
        <meshBasicMaterial color={color} />
      </mesh>

      <Text font={FONT_URL} position={[-5, 3, 0]} fontSize={0.6} color={color} anchorX="left" maxWidth={10}>
        {title.toUpperCase()}
      </Text>
      {subtitle && (
        <Text font={FONT_URL} position={[-5, 2.2, 0]} fontSize={0.35} color="gray" anchorX="left" maxWidth={10}>
          {subtitle}
        </Text>
      )}
      {items && items.map((item, idx) => (
        <Text key={idx} font={FONT_URL} position={[-5, 1 - (idx * 0.8), 0]} fontSize={0.28} color="white" anchorX="left" maxWidth={10} lineHeight={1.4}>
          • {item}
        </Text>
      ))}
    </group>
  );
};

// Procedural City/Road Elements
const RoadDecorations = () => {
  const count = 40;
  const items = useMemo(() => {
    return new Array(count).fill(0).map((_, i) => ({
      position: [
        (Math.random() - 0.5) * 50,
        Math.random() * 4,
        -i * 5 - 10 
      ] as [number, number, number],
      scale: Math.random() + 0.5,
      color: Math.random() > 0.5 ? COLORS.primary : COLORS.secondary
    }));
  }, []);

  return (
    <group>
      {items.map((item, i) => (
        <mesh key={i} position={item.position}>
          <boxGeometry args={[1, item.scale * 4, 1]} />
          <meshStandardMaterial color={item.color} emissive={item.color} emissiveIntensity={0.5} transparent opacity={0.6} />
        </mesh>
      ))}
       {/* Floor Grid */}
       <gridHelper args={[200, 100, 0x444444, 0x222222]} position={[0, -2, -100]} />
    </group>
  );
};

export const World = ({ setProgress }: { setProgress: (n: number) => void }) => {
  const scroll = useScroll();
  const cameraGroup = useRef<THREE.Group>(null);
  
  useFrame((state, delta) => {
    if(!cameraGroup.current) return;

    const scrollOffset = scroll.offset;
    setProgress(scrollOffset);

    // Camera Movement Logic - mimic "driving" forward
    // Total distance of the 'track' is 100 units
    const targetZ = -scrollOffset * 110; 
    
    // Smooth lerp for camera
    cameraGroup.current.position.z = THREE.MathUtils.lerp(cameraGroup.current.position.z, targetZ, delta * 5);
    
    // Slight camera shake/sway based on mouse for parallax
    const mouseX = state.mouse.x * 2;
    const mouseY = state.mouse.y * 1;
    cameraGroup.current.position.x = THREE.MathUtils.lerp(cameraGroup.current.position.x, mouseX, delta * 2);
    cameraGroup.current.position.y = THREE.MathUtils.lerp(cameraGroup.current.position.y, mouseY, delta * 2);
  });

  return (
    <group>
      <group ref={cameraGroup}>
        <PerspectiveCamera makeDefault position={[0, 1, 5]} fov={60} />
        {/* The "Avatar" or Vehicle Representation */}
        <group position={[0, -1, -3]}>
           {/* Simple futuristic scooter/bike representation using geometry */}
           <mesh position={[0, 0.5, 0]}>
             <capsuleGeometry args={[0.3, 1, 4, 8]} />
             <meshStandardMaterial color="white" metalness={0.8} roughness={0.2} />
           </mesh>
           {/* Trail/Engine glow */}
           <pointLight position={[0, 0.5, 1]} distance={5} intensity={5} color={COLORS.primary} />
        </group>
      </group>

      {/* --- SCENE CONTENT ALONG Z-AXIS --- */}

      {/* 1. HERO SECTION (Z: 0 to -10) */}
      <group position={[0, 0, -5]}>
        <SectionTitle position={[0, 2, 0]} text={RESUME_DATA.name} color={COLORS.primary} scale={1.5} />
        <Float>
          <Text font={FONT_URL} position={[0, 0.5, 0]} fontSize={0.5} color="white">
            SCROLL TO EXPLORE
          </Text>
        </Float>
      </group>

      {/* 2. EDUCATION SECTION (Z: -20) */}
      <group position={[0, 0, -20]}>
         <SectionTitle position={[-6, 4, 0]} text="EDUCATION" color={COLORS.secondary} />
         <InfoCard 
            position={[4, 1, 0]}
            color={COLORS.secondary}
            title={RESUME_DATA.education.degree}
            subtitle={`${RESUME_DATA.education.institution} | ${RESUME_DATA.education.year}`}
            items={[`Performance: ${RESUME_DATA.education.performance}`]}
         />
      </group>

      {/* 3. EXPERIENCE SECTION (Z: -35 to -45) */}
      <group position={[0, 0, -35]}>
         <SectionTitle position={[0, 6, -5]} text="EXPERIENCE" color={COLORS.accent} />
         
         {/* Job 1 */}
         <InfoCard 
            position={[-5, 0, 0]}
            color={COLORS.accent}
            title={RESUME_DATA.experience[0].role}
            subtitle={RESUME_DATA.experience[0].company + " | " + RESUME_DATA.experience[0].period}
            items={RESUME_DATA.experience[0].points.slice(0, 3)} // Show top 3 points
         />
         
         {/* Job 2 */}
         <InfoCard 
            position={[5, 0, -10]}
            color={COLORS.accent}
            title={RESUME_DATA.experience[1].role}
            subtitle={RESUME_DATA.experience[1].company + " | " + RESUME_DATA.experience[1].period}
            items={RESUME_DATA.experience[1].points.slice(0, 3)}
         />
      </group>

      {/* 4. SKILLS "TUNNEL" (Z: -60) */}
      <group position={[0, 0, -60]}>
         <SectionTitle position={[0, 5, 0]} text="CORE SKILLS" color={COLORS.primary} />
         
         <Float floatIntensity={2} rotationIntensity={1}>
            <group position={[-6, 0, 0]} rotation={[0, 0.5, 0]}>
                <Text font={FONT_URL} fontSize={0.8} color={COLORS.secondary} maxWidth={4} textAlign="center">
                    PRODUCT MANAGEMENT
                    {'\n\n'}
                    {RESUME_DATA.skills.product}
                </Text>
            </group>
         </Float>

         <Float floatIntensity={2} rotationIntensity={1} speed={2}>
            <group position={[6, 1, -5]} rotation={[0, -0.5, 0]}>
                <Text font={FONT_URL} fontSize={0.8} color={COLORS.secondary} maxWidth={4} textAlign="center">
                    DATA & ANALYTICS
                    {'\n\n'}
                    {RESUME_DATA.skills.data}
                </Text>
            </group>
         </Float>
      </group>

      {/* 5. PROJECTS (Z: -80) */}
      <group position={[0, 0, -80]}>
          <SectionTitle position={[0, 6, 0]} text="KEY PROJECTS" color="#fff" />
          
          {RESUME_DATA.projects.map((project, i) => (
             <InfoCard 
                key={i}
                position={[i % 2 === 0 ? -6 : 6, 0, -i * 8]}
                color={COLORS.primary}
                title={project.title}
                subtitle={project.subtitle}
                items={project.description}
             />
          ))}
      </group>

      {/* 6. CONTACT / END (Z: -110) */}
      <group position={[0, 0, -110]}>
        <SectionTitle position={[0, 3, 0]} text="GET IN TOUCH" color={COLORS.secondary} />
        <group position={[0, -1, 0]}>
             <Text font={FONT_URL} position={[0, 0, 0]} fontSize={0.6} color="white">
                {RESUME_DATA.email}
             </Text>
             <Text font={FONT_URL} position={[0, -1, 0]} fontSize={0.6} color="white">
                {RESUME_DATA.contact}
             </Text>
             <Text font={FONT_URL} position={[0, -2, 0]} fontSize={0.6} color="white">
                Mahoba, Uttar Pradesh
             </Text>
        </group>
        {/* End visual indicator */}
        <mesh position={[0, 0, -10]}>
            <ringGeometry args={[5, 6, 32]} />
            <meshBasicMaterial color={COLORS.secondary} />
        </mesh>
      </group>

      {/* ENVIRONMENT DECORATION */}
      <RoadDecorations />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      <fog attach="fog" args={['#050505', 5, 30]} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
    </group>
  );
};