export default function Home() {
  return (
    <div className="py-12 px-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="mb-4">
          Steven Gonzalez
        </h1>
        <p className="text-xl text-muted-foreground mb-6">
          Senior Full-Stack Engineer — PHP • TypeScript • GraphQL
        </p>
        <div className="bg-muted border border-border rounded-lg p-6 max-w-2xl">
          <h3 className="mb-2">Portfolio Development Progress</h3>
          <p className="text-muted-foreground mb-4">
            Phase 1: Foundation & Scaffold in progress.
          </p>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">Next.js 15 + TypeScript ✓</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">Tailwind CSS Design System ✓</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">MDX Infrastructure ✓</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-sm">Theme System ✓</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}