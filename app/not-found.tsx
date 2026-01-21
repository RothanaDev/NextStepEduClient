import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
    return (
        <div className="flex h-screen items-center justify-center">
            <div className="text-center space-y-4">
                <Image
                    src="/images/404.png"
                    alt="Not Found"
                    width={400}
                    height={400}
                    className="mx-auto"
                />
                <h1 className="text-3xl font-bold tracking-tight">Page Not Found</h1>
                <p className="text-lg text-muted-foreground mx-auto max-w-[500px]">
                    Oops! The page you are looking for doesn’t exist or has been moved.
                    Let's get you back on track.
                </p>
                <Link href="/">
                    <Button size="lg" className="px-8">Go Home</Button>
                </Link>
            </div>
        </div>
    );
}
