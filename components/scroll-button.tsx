"use client"

import type React from "react"
import { Button } from "@/components/ui/button"
import type { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"

interface ScrollButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  targetId: string
  icon?: LucideIcon
  variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link"
  size?: "default" | "sm" | "lg" | "icon"
}

export function ScrollButton({
  targetId,
  children,
  icon: Icon,
  variant = "default",
  size = "default",
  className,
  ...props
}: ScrollButtonProps) {
  const handleClick = () => {
    const element = document.getElementById(targetId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
  }

  return (
    <Button variant={variant} size={size} className={cn(className)} onClick={handleClick} {...props}>
      {Icon && <Icon className="mr-2 h-5 w-5" />}
      {children}
    </Button>
  )
}
