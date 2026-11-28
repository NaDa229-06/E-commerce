export default function AppPromo() {
  return (
    <section className="container py-10">
      <div className="rounded-2xl bg-linear-to-r from-green-50 to-blue-50 p-8 text-center sm:text-start">
        <p className="text-xs font-bold uppercase tracking-widest text-green-600">📱 Mobile App</p>
        <h2 className="mt-2 text-3xl font-bold text-gray-800">Shop Faster on Our App</h2>
        <p className="mt-2 text-gray-500">Get app-exclusive deals & 15% off your first order.</p>
        <div className="mt-5 flex flex-wrap justify-center gap-3 sm:justify-start">
          <a href="#" className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm text-white">App Store</a>
          <a href="#" className="rounded-lg bg-gray-900 px-5 py-2.5 text-sm text-white">Google Play</a>
        </div>
        <p className="mt-4 text-sm text-gray-500">
          <span className="text-amber-400">★★★★★</span> 4.9 · 100K+ downloads
        </p>
      </div>
    </section>
  );
}
