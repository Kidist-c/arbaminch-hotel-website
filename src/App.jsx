import { MapPin } from 'lucide-react'

function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#F8F5EF] px-6 text-center text-[#242424]">
      <h1 className="text-4xl font-semibold text-[#18382D] sm:text-5xl">
        Arba Minch Hotel
      </h1>
      <p className="mt-4 flex items-center gap-2 text-[#6D706B]">
        <MapPin size={18} aria-hidden="true" />
        A concept website inspired by Arba Minch, Ethiopia
      </p>
    </main>
  )
}

export default App