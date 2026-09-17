import Link from "next/link";
import { MainLayout } from "@/components/layout/MainLayout";
import { ArrowLeft, LifeBuoy, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <MainLayout>
      <section className="min-h-[70vh] flex items-center justify-center py-20 bg-gradient-to-b from-slate-50 via-white to-white">
        <div className="container-merostay text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3.5 py-1.5 text-xs font-bold text-primary mb-6 border border-indigo-100">
            <span>ERROR 404</span>
          </div>

          <h1 className="text-7xl sm:text-8xl font-black tracking-tight text-dark-navy mb-4">
            404
          </h1>

          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-dark-navy mb-3">
            Page not found
          </h2>

          <p className="text-base sm:text-lg text-secondary-text leading-relaxed mb-8 max-w-md mx-auto">
            Sorry, we couldn&rsquo;t locate the page you were looking for. The link may be broken or the URL might have moved.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link href="/">
              <Button size="lg" className="w-full sm:w-auto gap-2 px-6">
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Home</span>
              </Button>
            </Link>
            <Link href="/download">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 px-6">
                <Smartphone className="h-4 w-4" aria-hidden="true" />
                <span>Get the App</span>
              </Button>
            </Link>
            <Link href="/support">
              <Button variant="outline" size="lg" className="w-full sm:w-auto gap-2 px-6">
                <LifeBuoy className="h-4 w-4" aria-hidden="true" />
                <span>Support Center</span>
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}