import { BedDouble, Building, Building2 } from "lucide-react";

const categories = [
  {
    id: "rooms",
    title: "Rooms",
    icon: BedDouble,
    description: "Explore private single rooms and shared spaces suited for students and young professionals.",
    badge: "Flexible stays",
  },
  {
    id: "flats",
    title: "Flats",
    icon: Building,
    description: "Discover self-contained 1BHK, 2BHK, and multi-room flats for independent or family living.",
    badge: "Independent living",
  },
  {
    id: "hostels",
    title: "Hostels",
    icon: Building2,
    description: "Browse student and community hostels with meal amenities, security, and communal facilities.",
    badge: "Community housing",
  },
] as const;

export function ExploreCategories() {
  return (
    <section className="section-merostay bg-white" id="app-categories">
      <div className="container-merostay">
        <header className="max-w-2xl mx-auto text-center mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-secondary-text mb-3 border border-slate-200">
            <span>IN-APP CATEGORIES</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-dark-navy mb-4">
            Everything you need in one app
          </h2>
          <p className="text-base sm:text-lg text-secondary-text leading-relaxed">
            The Merostay Android application allows you to seamlessly toggle between three essential accommodation types.
          </p>
        </header>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="rounded-2xl border border-slate-200/90 bg-slate-50/50 p-7 hover:border-slate-300 hover:bg-white transition-all duration-200 shadow-xs"
              >
                <div className="flex items-center justify-between mb-5">
                  <div className="h-12 w-12 rounded-xl bg-indigo-50 text-primary flex items-center justify-center">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-semibold text-secondary-text bg-white px-2.5 py-1 rounded-full border border-slate-200">
                    {cat.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-dark-navy mb-2">
                  {cat.title}
                </h3>
                <p className="text-sm text-secondary-text leading-relaxed">
                  {cat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}