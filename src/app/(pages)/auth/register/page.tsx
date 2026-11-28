import type { Metadata } from "next";
import { ShieldIcon, StarIcon, TruckIcon } from "@/components/ui/Icons";
import RegisterForm from "./_components/RegisterForm";

export const metadata: Metadata = { title: "Create Account" };

const benefits = [
  { title: "Premium Quality", text: "Premium quality products sourced from trusted suppliers.", icon: StarIcon },
  { title: "Fast Delivery", text: "Same-day delivery available in most areas", icon: TruckIcon },
  { title: "Secure Shopping", text: "Your data and payments are completely secure", icon: ShieldIcon },
];

export default function RegisterPage() {
  return (
    <section className="container grid gap-12 py-12 lg:grid-cols-2">
      {/* Left: why join us */}
      <div>
        <h2 className="text-4xl font-bold text-gray-800">
          Welcome to <span className="text-green-600">FreshCart</span>
        </h2>
        <p className="mt-2 text-xl text-gray-700">
          Join thousands of happy customers who enjoy fresh groceries delivered right to their doorstep.
        </p>

        <ul className="mt-8 space-y-6">
          {benefits.map((benefit) => (
            <li key={benefit.title} className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-green-200 text-green-700">
                <benefit.icon className="size-5" />
              </span>
              <div>
                <h3 className="font-semibold text-gray-800">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.text}</p>
              </div>
            </li>
          ))}
        </ul>

        {/* Customer review */}
        <div className="mt-8 rounded-lg bg-white p-4 shadow-sm">
          <div className="flex items-center gap-4">
            <span className="grid size-12 place-items-center rounded-full bg-green-100 font-semibold text-green-700">SJ</span>
            <div>
              <h4 className="text-gray-700">Sarah Johnson</h4>
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon key={star} className="size-4" />
                ))}
              </div>
            </div>
          </div>
          <p className="mt-4 italic text-gray-600">
            &quot;FreshCart has transformed my shopping experience. The quality of the products is outstanding, and
            the delivery is always on time. Highly recommend!&quot;
          </p>
        </div>
      </div>

      {/* Right: the form */}
      <RegisterForm />
    </section>
  );
}
