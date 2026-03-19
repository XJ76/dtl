import Navbar from "@/components/navbar"
import Footer from "@/components/footer"

export default function Loading() {
  return (
    <main className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <section className="flex-1 pt-28 md:pt-36 pb-16 md:pb-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-background to-background" />

        <div className="relative container mx-auto px-4">
          <div className="max-w-3xl mb-12">
            <div className="h-6 w-44 rounded-full bg-primary/20 animate-pulse mb-5" />
            <div className="h-14 md:h-16 w-full max-w-2xl rounded-xl bg-muted animate-pulse mb-4" />
            <div className="h-14 md:h-16 w-4/5 max-w-xl rounded-xl bg-muted animate-pulse mb-8" />
            <div className="h-5 w-full max-w-2xl rounded bg-muted/80 animate-pulse mb-3" />
            <div className="h-5 w-11/12 max-w-xl rounded bg-muted/80 animate-pulse mb-8" />
            <div className="flex items-center gap-3">
              <div className="h-11 w-36 rounded-xl bg-primary/20 animate-pulse" />
              <div className="h-11 w-36 rounded-xl bg-muted animate-pulse" />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="h-[190px] rounded-2xl border border-border bg-card shadow-card p-5 flex flex-col justify-end animate-pulse"
              >
                <div className="h-8 w-8 rounded-full bg-primary/20 mb-4" />
                <div className="h-4 w-28 rounded bg-muted mb-2" />
                <div className="h-4 w-20 rounded bg-muted" />
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-center gap-3 text-sm text-muted-foreground">
            <span className="h-5 w-5 rounded-full border-2 border-primary border-t-transparent animate-spin" />
            Preparing your logistics dashboard...
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
