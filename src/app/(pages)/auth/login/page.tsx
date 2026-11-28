import type { Metadata } from "next";
import Image from "next/image";
import { HeadsetIcon, ShieldIcon, TruckIcon } from "@/components/ui/Icons";
import LoginForm from "./_components/LoginForm";

export const metadata: Metadata = { title: "Sign In" };

const features = [
  { name: "Free Delivery", icon: TruckIcon },
  { name: "Secure Payment", icon: ShieldIcon },
  { name: "24/7 Support", icon: HeadsetIcon },
];

export default function LoginPage() {
  return (
    <section className="container grid items-center gap-12 py-16 lg:grid-cols-2">
      {/* Left: picture and text (hidden on small screens) */}
      <div className="hidden text-center lg:block">
        <Image
          src="https://storage.googleapis.com/uxpilot-auth.appspot.com/2e5810ff3e-e750761ebcd4ae5907db.png"
          alt="Fresh vegetables and fruits in a shopping cart"
          width={600}
          height={384}
          unoptimized // the browser loads it directly from the link
          className="h-96 w-full rounded-2xl object-cover shadow-lg"
        />
        <h2 className="mt-6 text-3xl font-bold text-gray-800">FreshCart - Your One-Stop Shop for Fresh Products</h2>
        <p className="mt-4 text-lg text-gray-600">
          Join thousands of happy customers who trust FreshCart for their daily grocery needs
        </p>
        <div className="mt-6 flex justify-center gap-8 text-sm text-gray-500">
          {features.map((feature) => (
            <span key={feature.name} className="flex items-center gap-2">
              <feature.icon className="size-4 text-green-600" /> {feature.name}
            </span>
          ))}
        </div>
      </div>

      {/* Right: the form */}
      <LoginForm />
    </section>
  );
}
