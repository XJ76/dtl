"use client"

import { useEffect } from "react"
import Link from "next/link"
import { AlertTriangle, ArrowRight, RefreshCw } from "lucide-react"

import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <section className="flex-1 pt-28 md:pt-36 pb-16 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-destructive/10 via-background to-background" />

        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <div className="bg-card border border-border rounded-2xl shadow-card p-8 md:p-10">
              <div className="inline-flex items-center gap-2 bg-destructive/10 text-destructive px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide uppercase mb-6">
                <AlertTriangle className="h-4 w-4" />
                Service Interruption
              </div>

              <h1 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight mb-4">
                We hit a route issue while loading this page
              </h1>

              <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-7">
                The request could not be completed right now. You can retry this page, return to the homepage,
                or move to another section using navigation below.
              </p>

              {error.digest && (
                <p className="text-xs text-muted-foreground mb-7">
                  Reference ID: {error.digest}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 mb-8">
                <Button onClick={reset} className="bg-primary hover:bg-primary/90">
                  Try Again <RefreshCw className="ml-2 h-4 w-4" />
                </Button>
                <Link href="/">
                  <Button variant="outline" className="border-border">
                    Back Home
                  </Button>
                </Link>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link
                  href="/services"
                  className="group rounded-xl border border-border p-4 hover:bg-muted/40 transition-colors"
                >
                  <p className="text-sm font-semibold mb-1">Explore Services</p>
                  <p className="text-xs text-muted-foreground">View logistics and supply chain solutions.</p>
                  <ArrowRight className="h-4 w-4 mt-3 text-primary group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/projects"
                  className="group rounded-xl border border-border p-4 hover:bg-muted/40 transition-colors"
                >
                  <p className="text-sm font-semibold mb-1">See Projects</p>
                  <p className="text-xs text-muted-foreground">Review completed transport and freight work.</p>
                  <ArrowRight className="h-4 w-4 mt-3 text-primary group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link
                  href="/contact"
                  className="group rounded-xl border border-border p-4 hover:bg-muted/40 transition-colors"
                >
                  <p className="text-sm font-semibold mb-1">Contact Team</p>
                  <p className="text-xs text-muted-foreground">Reach out for urgent support or assistance.</p>
                  <ArrowRight className="h-4 w-4 mt-3 text-primary group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
