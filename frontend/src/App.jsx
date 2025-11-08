import React from 'react'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full space-y-8">
        <header className="text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-indigo-600 via-sky-500 to-rose-500">
            CineQuest — Tailwind v3 test
          </h1>
          <p className="mt-3 text-gray-600">
            If the styles below look colorful and responsive, Tailwind is working.
          </p>
        </header>

        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-6 rounded-lg shadow-lg bg-white border border-gray-100">
            <div className="h-24 rounded-md bg-gradient-to-br from-indigo-400 to-indigo-700 flex items-center justify-center text-white font-semibold">
              Gradient box
            </div>
            <p className="mt-3 text-sm text-gray-500">Utilities: gradient, rounded, shadow.</p>
          </div>
          <div className="p-6 rounded-lg shadow-lg bg-white border border-gray-100">
            <div className="h-24 rounded-md bg-green-500 flex items-center justify-center text-white font-semibold">
              Green box
            </div>
            <p className="mt-3 text-sm text-gray-500">Utilities: color and padding.</p>
          </div>
          <div className="p-6 rounded-lg shadow-lg bg-white border border-gray-100">
            <div className="h-24 rounded-md bg-pink-500 flex items-center justify-center text-white font-semibold">
              Pink box
            </div>
            <p className="mt-3 text-sm text-gray-500">Utilities: responsive layout.</p>
          </div>
        </section>

        <section className="flex items-center justify-center">
          <button className="px-6 py-3 rounded-md bg-sky-600 hover:bg-sky-700 text-white font-medium shadow transition">
            Tailwind button — hover me
          </button>
        </section>

        <footer className="text-center text-xs text-gray-400">
          Tip: Resize the window or inspect elements to see responsive utilities (e.g., text size).
        </footer>
      </div>
    </div>
  )
}