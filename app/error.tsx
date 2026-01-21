'use client';

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="flex min-h-[70vh] w-full flex-col items-center justify-center p-4">
            <div className="w-full max-w-md space-y-8 text-center">
                <div className="relative mx-auto h-64 w-64">
                    <Image
                        src="/images/error.png"
                        alt="Error"
                        fill
                        className="object-contain"
                    />
                </div>

                <div className="space-y-4">
                    <h2 className="text-3xl font-bold tracking-tight">Something went wrong!</h2>
                    <p className="text-muted-foreground text-lg">
                        We hit a snag while loading this page.
                    </p>
                </div>

                <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0 justify-center">
                    <Button
                        variant="default"
                        size="lg"
                        onClick={() => reset()}
                        className="px-8"
                    >
                        Try again
                    </Button>
                    <Button
                        variant="outline"
                        size="lg"
                        onClick={() => window.location.href = '/'}
                        className="px-8"
                    >
                        Go Home
                    </Button>
                </div>
            </div>
        </div>
    );
}
