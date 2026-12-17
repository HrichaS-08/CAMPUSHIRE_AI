export default function App() {
  return (
    <main className="min-h-svh bg-slate-950 text-slate-100 flex items-center justify-center px-6">
      <div className="max-w-lg text-center">
        <p className="text-sm uppercase tracking-[0.2em] text-teal-300">CampusHire AI</p>
        <h1 className="mt-3 text-4xl font-semibold">Day 1 scaffold</h1>
        <p className="mt-4 text-slate-300">
          React, Vite, and Tailwind are ready. The API health check lives at
          {' '}
          <code className="rounded bg-slate-800 px-1.5 py-0.5 text-teal-200">/api/health</code>.
        </p>
      </div>
    </main>
  )
}
