export default function TailwindLab() {
  return (
    <div className="p-6 space-y-8">
      {/* Typography + spacing */}
      <section className="space-y-3">
        <h1 className="text-3xl font-bold">Tailwind Demo</h1>
        <p className="text-sm text-gray-600">
          Spacing, typography, background colors, responsive layout, filters, and grid.
        </p>
        <div className="flex flex-wrap gap-3">
          <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-sm">Badge</span>
          <span className="px-3 py-1 rounded-full bg-green-100 text-green-800 text-sm">Badge</span>
          <span className="px-3 py-1 rounded-full bg-red-100 text-red-800 text-sm">Badge</span>
        </div>
      </section>

      {/* Background colors + responsive */}
      <section className="rounded-lg p-4 bg-slate-100 md:bg-slate-200 lg:bg-slate-300">
        <h2 className="text-xl font-semibold">Responsive Background</h2>
        <p className="text-sm text-gray-700">
          Background changes at <code className="font-mono">md</code> and <code className="font-mono">lg</code>.
        </p>
      </section>

      {/* Filters */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Filters</h2>
        <div className="flex flex-wrap gap-4 items-center">
          <img
            className="h-24 w-24 rounded object-cover"
            src="https://picsum.photos/200"
            alt="Normal"
          />
          <img
            className="h-24 w-24 rounded object-cover grayscale"
            src="https://picsum.photos/201"
            alt="Grayscale"
          />
          <img
            className="h-24 w-24 rounded object-cover blur-sm"
            src="https://picsum.photos/202"
            alt="Blur"
          />
          <img
            className="h-24 w-24 rounded object-cover brightness-125"
            src="https://picsum.photos/203"
            alt="Bright"
          />
        </div>
      </section>

      {/* Grid layout */}
      <section className="space-y-3">
        <h2 className="text-xl font-semibold">Grid Layout</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {["One", "Two", "Three", "Four"].map((label) => (
            <div key={label} className="rounded-lg bg-white p-4 shadow">
              <div className="text-lg font-semibold">{label}</div>
              <div className="text-sm text-gray-600">Grid card</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}