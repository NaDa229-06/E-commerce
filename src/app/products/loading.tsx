// Shown automatically while a products page is loading its data
export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-32 text-gray-500">
      <span className="size-10 animate-spin rounded-full border-4 border-green-200 border-t-green-600" />
      <p className="text-sm">Loading products...</p>
    </div>
  );
}
