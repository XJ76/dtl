"use client"

import { useRef, useEffect, useState } from "react"
import { useFrame, useThree } from "@react-three/fiber"
import { Sphere } from "@react-three/drei"
import type { Mesh } from "three"
import { useMediaQuery } from "@/hooks/use-media-query"
import * as THREE from "three"

export default function Globe() {
  const meshRef = useRef<Mesh>(null)
  const isMobile = useMediaQuery("(max-width: 768px)")
  const { viewport } = useThree()
  const [scale, setScale] = useState(1)
  const [texture, setTexture] = useState<THREE.Texture | null>(null)
  const [textureError, setTextureError] = useState(false)

  // Adjust scale based on viewport size
  useEffect(() => {
    setScale(isMobile ? 0.8 : 1)
  }, [isMobile, viewport])

  // Create a procedural texture for the globe
  useEffect(() => {
    try {
      // Try to load an external texture first
      const textureLoader = new THREE.TextureLoader()
      textureLoader.load(
        "https://images.unsplash.com/photo-1614730321146-b6fa6a46bcb4?auto=format&fit=crop&q=80&w=1024",
        (loadedTexture) => {
          setTexture(loadedTexture)
        },
        undefined,
        () => {
          // If external texture fails, create a procedural texture
          createProceduralTexture()
        },
      )
    } catch (error) {
      console.error("Error with texture:", error)
      createProceduralTexture()
    }
  }, [])

  // Create a procedural texture as fallback
  const createProceduralTexture = () => {
    try {
      const canvas = document.createElement("canvas")
      canvas.width = 512
      canvas.height = 256
      const context = canvas.getContext("2d")

      if (context) {
        // Create a gradient background
        const gradient = context.createLinearGradient(0, 0, 0, 256)
        gradient.addColorStop(0, "#1e88e5")
        gradient.addColorStop(0.5, "#29b6f6")
        gradient.addColorStop(1, "#0d47a1")
        context.fillStyle = gradient
        context.fillRect(0, 0, 512, 256)

        // Add some "continents"
        context.fillStyle = "#43a047"

        // Random continent shapes
        for (let i = 0; i < 8; i++) {
          const x = Math.random() * 512
          const y = Math.random() * 256
          const size = 20 + Math.random() * 40

          context.beginPath()
          context.moveTo(x, y)

          // Create irregular shape
          for (let j = 0; j < 6; j++) {
            const angle = (Math.PI * 2 * j) / 6
            const distance = size * (0.5 + Math.random() * 0.5)
            const pointX = x + Math.cos(angle) * distance
            const pointY = y + Math.sin(angle) * distance
            context.lineTo(pointX, pointY)
          }

          context.closePath()
          context.fill()
        }

        // Create texture from canvas
        const proceduralTexture = new THREE.CanvasTexture(canvas)
        setTexture(proceduralTexture)
      } else {
        setTextureError(true)
      }
    } catch (error) {
      console.error("Error creating procedural texture:", error)
      setTextureError(true)
    }
  }

  useFrame((state, delta) => {
    if (meshRef.current) {
      // Slower rotation on mobile for better performance
      meshRef.current.rotation.y += delta * (isMobile ? 0.05 : 0.1)
    }
  })

  return (
    <Sphere args={[scale, isMobile ? 32 : 64, isMobile ? 32 : 64]} ref={meshRef}>
      {texture ? (
        <meshStandardMaterial map={texture} />
      ) : (
        // Fallback material if texture fails to load
        <meshStandardMaterial color={textureError ? "#1e88e5" : "#2196f3"} />
      )}
    </Sphere>
  )
}
