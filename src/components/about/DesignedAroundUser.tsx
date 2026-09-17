import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { CheckCircle2 } from "lucide-react";

export function DesignedAroundUser() {
  return (
    <section className="section-merostay bg-white" id="designed-around-user">
      <div className="container-merostay">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column */}
          <div className="lg:col-span-7 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-secondary-text mb-4 border border-slate-200">
              <span>USER EXPERIENCE</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-dark-navy mb-6 leading-tight">
              Built for a simpler accommodation journey.
            </h2>

            <p className="text-base sm:text-lg text-secondary-text leading-relaxed mb-6">
              Merostay is designed to keep the experience focused—from discovering accommodation options to exploring property information and using the mobile application.
            </p>

            <p className="text-base text-secondary-text leading-relaxed mb-8">
              Every part of the product is built around the person looking for a place to stay. The website introduces the platform, the app provides the full experience, and the connection between them feels natural.
            </p>

            <div className="space-y-3 pt-6 border-t border-slate-200/80">
              <div className="flex items-center gap-3 text-sm text-secondary-text">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span>Streamlined mobile navigation for swift category browsing</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-secondary-text">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span>Dedicated views for single rooms, private flats, and student hostels</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-secondary-text">
                <CheckCircle2 className="h-5 w-5 text-primary shrink-0" />
                <span>Clear privacy policies, account deletion, and direct user support</span>
              </div>
            </div>
          </div>

          {/* Right Column: DeviceFrame */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-sm">
              <DeviceFrame
                variant="showcase"
                screenTitle="Explore Stays"
                screenSubtitle="Designed around you"
                activeCategory="rooms"
                activeTab="discover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}