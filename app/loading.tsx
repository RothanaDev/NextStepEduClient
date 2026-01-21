import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex h-screen w-full flex-col items-center justify-center space-y-8 bg-background/50 backdrop-blur-sm">
      <div className="relative">
        {/* Premium Animated Loader */}
        <div className="h-24 w-24 rounded-full border-4 border-primary/20 border-t-primary animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="h-12 w-12 rounded-full bg-primary/10 animate-pulse" />
        </div>
      </div>

      <div className="flex flex-col items-center space-y-4">
        <h2 className="text-xl font-medium animate-pulse">Loading NextStepEdu...</h2>
        <div className="flex space-x-2">
          <Skeleton className="h-2 w-2 rounded-full animate-bounce [animation-delay:-0.3s]" />
          <Skeleton className="h-2 w-2 rounded-full animate-bounce [animation-delay:-0.15s]" />
          <Skeleton className="h-2 w-2 rounded-full animate-bounce" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-5xl px-4 mt-8 opacity-40">
        {[1, 2, 3].map((i) => (
          <div key={i} className="space-y-3">
            <Skeleton className="h-[200px] w-full rounded-xl" />
            <Skeleton className="h-4 w-3/4 rounded-lg" />
            <Skeleton className="h-4 w-1/2 rounded-lg" />
          </div>
        ))}
      </div>
    </div>
  );
}