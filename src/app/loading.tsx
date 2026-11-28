
// Shared loading spinner. Use it anywhere: <Loading /> or <Loading text="Loading products..." />
export default function Loading({ text = "Loading..." }: { text?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-32 text-gray-500">
      <span className="size-10 animate-spin rounded-full border-4 border-green-200 border-t-green-600" />
      <p className="text-sm">{text}</p>
    </div>
  );
}
