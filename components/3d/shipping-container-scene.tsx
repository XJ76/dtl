"use client"

import { Suspense, useRef, useEffect, useState } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import { OrbitControls, Environment, PerspectiveCamera, Text, Box } from "@react-three/drei"
import type { Group } from "three"
import { useMediaQuery } from "@/hooks/use-media-query"

function SimpleShippingContainers() {
  const group = useRef<Group>(null)
  const isMobile = useMediaQuery("(max-width: 768px)")

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * (isMobile ? 0.1 : 0.2)
    }
  })

  const scale = isMobile ? 0.3 : 0.4
  const textSize = isMobile ? 0.4 : 0.5
  const textPosition = isMobile ? [0, 1.2, 0] : [0, 1.5, 0]

  // Create a simple shipping container
  const createContainer = (position: [number, number, number], rotation: [number, number, number], color: string) => {
    return (
      <group position={position} rotation={rotation} scale={scale}>
        {/* Main container body */}
        <Box args={[2, 1, 4]} position={[0, 0.5, 0]}>
          <meshStandardMaterial color={color} />
        </Box>

        {/* Container ridges */}
        <Box args={[2.05, 0.05, 4.05]} position={[0, 0.05, 0]}>
          <meshStandardMaterial color="#455a64" />
        </Box>
        <Box args={[2.05, 0.05, 4.05]} position={[0, 0.95, 0]}>
          <meshStandardMaterial color="#455a64" />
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
          <meshStandardMaterial color="#37474f" />
        </Box>
      </group>
    )
  }

  return (
    <group ref={group}>
      {createContainer([0, 0, 0], [0, Math.PI / 4, 0], "#e65100")}
      {createContainer(isMobile ? [0.9, 0.4, 0.4] : [1.2, 0.5, 0.5], [0, -Math.PI / 6, 0], "#f57c00")}
      {createContainer(isMobile ? [-0.8, 0.2, -0.6] : [-1, 0.3, -0.8], [0, Math.PI / 3, 0], "#ff9800")}
      <Text
        position={textPosition}
        fontSize={textSize}
        color="#0ea5e9"
        anchorX="center"
        anchorY="middle"
        font="/fonts/Inter_Bold.json"
        maxWidth={isMobile ? 2 : 4}
        textAlign="center"
      >
        DTL PROJECTS
      </Text>
    </group>
  )
}

export default function ShippingContainerScene() {
  const isMobile = useMediaQuery("(max-width: 768px)")
  const [mounted, setMounted] = useState(false)

  // Prevent hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return null

  return (
    <div className="w-full h-[250px] sm:h-[300px] md:h-[400px] rounded-2xl overflow-hidden shadow-2xl">
      <Canvas dpr={[1, isMobile ? 1.5 : 2]}>
        <PerspectiveCamera makeDefault position={isMobile ? [0, 1, 6] : [0, 1, 5]} fov={isMobile ? 50 : 40} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
        <Suspense fallback={null}>
          <SimpleShippingContainers />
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
