import { HeadsetIcon, ReturnIcon, ShieldIcon, TruckIcon } from "@/components/ui/Icons";

const features = [
  { title: "Free Shipping", text: "On orders over 500 EGP", icon: TruckIcon, color: "bg-blue-50 text-blue-500" },
  { title: "Secure Payment", text: "100% secure transactions", icon: ShieldIcon, color: "bg-green-50 text-green-500" },
  { title: "Easy Returns", text: "14-day return policy", icon: ReturnIcon, color: "bg-orange-50 text-orange-500" },
  { title: "24/7 Support", text: "Dedicated support team", icon: HeadsetIcon, color: "bg-purple-50 text-purple-500" },
];

export default function Features() {
  return (
    <section className="bg-gray-50 py-8">
      <div className="container grid grid-cols-2 gap-4 lg:grid-cols-4">
        {features.map((feature) => (
          <div key={feature.title} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
            <span className={`grid size-12 shrink-0 place-items-center rounded-full ${feature.color}`}>
              <feature.icon />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-gray-800">{feature.title}</h3>
              <p className="text-xs text-gray-500">{feature.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
