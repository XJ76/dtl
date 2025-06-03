"use client"

import { Suspense, useEffect, useState, useRef } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Environment, PerspectiveCamera, Box } from "@react-three/drei"
import Globe from "./globe"
import { useMediaQuery } from "@/hooks/use-media-query"

// Simplified shipping container component that doesn't rely on external GLB file
function SimpleShippingContainer() {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const containerRef = useRef(null)

  useEffect(() => {
    if (containerRef.current) {
      // Add some animation to the container
      const interval = setInterval(() => {
        if (containerRef.current) {
          containerRef.current.rotation.y += 0.01
        }
      }, 50)
      return () => clearInterval(interval)
    }
  }, [])

  return (
    <group
      ref={containerRef}
      position={isMobile ? [0.8, -0.5, 0] : [1.5, -0.5, 0]}
      rotation={[0, Math.PI / 4, 0]}
      scale={isMobile ? 0.3 : 0.5}
    >
      {/* Main container body */}
      <Box args={[2, 1, 4]} position={[0, 0.5, 0]}>
        <meshStandardMaterial color="#e65100" />
      </Box>

      {/* Container ridges */}
      <Box args={[2.05, 0.05, 4.05]} position={[0, 0.05, 0]}>
        <meshStandardMaterial color="#bf360c" />
      </Box>
      <Box args={[2.05, 0.05, 4.05]} position={[0, 0.95, 0]}>
        <meshStandardMaterial color="#bf360c" />
      </Box>

      {/* Container details */}
      <Box args={[0.1, 0.8, 0.1]} position={[0.9, 0.5, 1.9]}>
        <meshStandardMaterial color="#263238" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[-0.9, 0.5, 1.9]}>
        <meshStandardMaterial color="#263238" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[0.9, 0.5, -1.9]}>
        <meshStandardMaterial color="#263238" />
      </Box>
      <Box args={[0.1, 0.8, 0.1]} position={[-0.9, 0.5, -1.9]}>
        <meshStandardMaterial color="#263238" />
      </Box>

      {/* Container door */}
      <Box args={[1.8, 0.7, 0.05]} position={[0, 0.5, 1.95]}>
        <meshStandardMaterial color="#455a64" />
      </Box>
    </group>
  )
}

export default function HeroScene() {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="w-full h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl">
      <Canvas dpr={[1, isMobile ? 1.5 : 2]}>
        <PerspectiveCamera makeDefault position={isMobile ? [0, 0, 6] : [0, 0, 5]} fov={isMobile ? 50 : 40} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <Suspense fallback={null}>
          <Globe />
          <SimpleShippingContainer />
          <Environment preset="city" />
        </Suspense>
        <OrbitControls
          enableZoom={false}
          autoRotate
          autoRotateSpeed={isMobile ? 0.3 : 0.5}
          enableDamping={true}
          dampingFactor={0.05}
          rotateSpeed={isMobile ? 0.5 : 1}
          touchAction="pan-y"
        />
      </Canvas>
    </div>
  )
}
