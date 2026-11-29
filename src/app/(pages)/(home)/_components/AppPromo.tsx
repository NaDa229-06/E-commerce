import { AppleIcon, PlayIcon } from "@/components/ui/Icons";

const stores = [
  { small: "Download on the", name: "App Store", icon: AppleIcon },
  { small: "Get it on", name: "Google Play", icon: PlayIcon },
];

// Dark "Mobile App" card (shown next to the Newsletter)
export default function AppPromo() {
  return (
    <div className="relative overflow-hidden rounded-2xl bg-linear-to-br from-gray-900 to-gray-800 p-6 text-white shadow-xl">
      {/* Green light in the corner */}
      <span className="absolute -right-10 -top-10 size-40 rounded-full bg-green-500/20 blur-2xl" />

      <span className="relative inline-flex items-center gap-1 rounded-full bg-green-500/20 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-green-400">
        📱 Mobile App
      </span>
      <h3 className="relative mt-4 text-xl font-bold">Shop Faster on Our App</h3>
      <p className="relative mt-1 text-sm text-gray-400">Get app-exclusive deals &amp; 15% off your first order.</p>

      <div className="relative mt-5 space-y-3">
        {stores.map((store) => (
          <a key={store.name} href="#" className="flex items-center gap-3 rounded-xl bg-white/10 px-4 py-2.5 hover:bg-white/20">
            <store.icon className="size-5" />
            <span>
              <span className="block text-[9px] uppercase text-gray-400">{store.small}</span>
              <span className="block text-sm font-semibold">{store.name}</span>
            </span>
          </a>
        ))}
      </div>

      <p className="relative mt-5 text-xs text-gray-400">
        <span className="text-amber-400">★★★★★</span> 4.9 · 100K+ downloads
      </p>
    </div>
  );
}
