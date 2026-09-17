import { DeviceFrame } from "@/components/ui/DeviceFrame";

const screens = [
  {
    id: "discover",
    title: "01. Search & Filters",
    caption: "Easily switch categories and filter by location, budget, and stay preferences.",
    // Set to "/app-screenshots/discover.png" once real screenshot is dropped into public/app-screenshots/
    imageSrc: undefined,
    screenTitle: "Discover Stays",
    screenSubtitle: "Rooms, Flats & Hostels",
    activeCategory: "all" as const,
    activeTab: "discover" as const,
  },
  {
    id: "details",
    title: "02. Property Information",
    caption: "Examine clear photos, verified amenities, and transparent accommodation descriptions.",
    // Set to "/app-screenshots/details.png" once real screenshot is dropped into public/app-screenshots/
    imageSrc: undefined,
    screenTitle: "Property Overview",
    screenSubtitle: "Verified stay details",
    activeCategory: "flats" as const,
    activeTab: "discover" as const,
  },
  {
    id: "profile",
    title: "03. Saved & Account Control",
    caption: "Bookmark favorite accommodations and manage account preferences securely.",
    // Set to "/app-screenshots/profile.png" once real screenshot is dropped into public/app-screenshots/
    imageSrc: undefined,
    screenTitle: "Saved Places",
    screenSubtitle: "Access your bookmarks",
    activeCategory: "rooms" as const,
    activeTab: "saved" as const,
  },
];

export function AppPreview() {
  return (
    <section className="section-merostay bg-slate-900 text-white" id="app-preview">
      <div className="container-merostay">
        <header className="max-w-2xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400 mb-3 border border-indigo-500/20">
            <span>APP PREVIEW</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-4">
            A glimpse inside the app
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Here is what awaits you when you download and open the Merostay Android application.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto items-end">
          {screens.map((screen) => (
            <div key={screen.id} className="flex flex-col items-center">
              <div className="w-full flex justify-center mb-6">
                <DeviceFrame
                  variant="showcase"
                  imageSrc={screen.imageSrc}
                  imageAlt={screen.title}
                  screenTitle={screen.screenTitle}
                  screenSubtitle={screen.screenSubtitle}
                  activeCategory={screen.activeCategory}
                  activeTab={screen.activeTab}
                  className="shadow-2xl shadow-indigo-950/60"
                />
              </div>
              <div className="text-center max-w-xs">
                <h3 className="font-bold text-base text-white mb-1.5">{screen.title}</h3>
                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                  {screen.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}