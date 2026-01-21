'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <html>
      <head>
        <title>Something went wrong!</title>
      </head>
      <body>
        <div className="flex h-screen w-full flex-col items-center justify-center bg-background p-4">
          <div className="w-full max-w-md space-y-8 text-center">
            <div className="relative mx-auto h-64 w-64 overflow-hidden rounded-2xl bg-muted/30 backdrop-blur-xl">
              <Image
                src="/images/error.png"
                alt="Error"
                fill
                className="object-contain p-4"
              />
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-bold tracking-tight text-foreground">
                Oops! System Error
              </h1>
              <p className="text-lg text-muted-foreground">
                We encountered an unexpected error. Don't worry, our team has been notified.
              </p>
            </div>

            <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0 justify-center">
              <Button
                variant="default"
                size="lg"
                onClick={() => reset()}
                className="px-8 shadow-lg shadow-primary/20 transition-all hover:scale-105"
              >
                Try again
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() => window.location.href = '/'}
                className="px-8 backdrop-blur-sm transition-all hover:bg-muted/50"
              >
                Go to Homepage
              </Button>
            </div>

            {process.env.NODE_PATH === 'development' && (
              <div className="mt-8 rounded-lg bg-red-500/10 p-4 text-left">
                <p className="text-sm font-mono text-red-500 overflow-auto max-h-32">
                  {error.message || "An unknown error occurred"}
                  {error.digest && <span className="block mt-2 opacity-50">Digest: {error.digest}</span>}
                </p>
              </div>
            )}
          </div>
        </div>
      </body>
    </html>
  );
}