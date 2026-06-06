export default function Loading() {
  return (
    <div className="min-h-screen bg-[#fcfcfd] flex flex-col md:flex-row">
      <div className="w-20 lg:w-72 border-r border-zinc-100" />
      <main className="flex-1 p-8 lg:p-12">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-3 h-80 bg-zinc-100 rounded-4xl animate-pulse" />
            <div className="h-80 bg-zinc-100 rounded-4xl animate-pulse" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-64 bg-zinc-100 rounded-4xl animate-pulse" />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}