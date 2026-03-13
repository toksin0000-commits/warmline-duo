export default function RitualLoading() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 border-2 border-gray-200 border-t-gray-400 rounded-full animate-spin" />
        <p className="mt-4 text-gray-400 text-sm">načítám...</p>
      </div>
    </div>
  );
}