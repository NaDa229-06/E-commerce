const perks = ["Fresh Picks Weekly", "Free Delivery Codes", "Members-Only Deals"];

export default function Newsletter() {
  return (
    <section className="bg-gray-50 py-14">
      <div className="container grid items-center gap-8 lg:grid-cols-2">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-green-600">
            Newsletter · 50,000+ subscribers
          </p>
          <h2 className="mt-2 text-3xl font-bold text-gray-800">Get the Freshest Updates Delivered Free</h2>
          <p className="mt-2 text-gray-500">Weekly recipes, seasonal offers & exclusive member perks.</p>
          <div className="mt-4 flex flex-wrap gap-4 text-sm text-gray-600">
            {perks.map((perk) => (
              <span key={perk}>✓ {perk}</span>
            ))}
          </div>
        </div>

        <div>
          <form className="flex gap-2 rounded-xl border border-gray-200 bg-white p-1.5">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-3 text-sm outline-none"
            />
            <button type="submit" className="rounded-lg bg-green-600 px-5 py-2.5 text-sm font-semibold text-white">
              Subscribe
            </button>
          </form>
          <p className="mt-2 text-xs text-gray-400">✨ Unsubscribe anytime. No spam, ever.</p>
        </div>
      </div>
    </section>
  );
}
