import { Header } from '../components/Header.js'
import { Footer } from '../components/Footer.js'

const html = String.raw;

export function Home() {
  return html `
    ${Header()}

    <main>
      <section class="min-h-screen flex items-center">
        <div class="max-w-6xl mx-auto px-6 py-24">
          <p class="text-sm font-semibold uppercase tracking-wide text-blue-600">
            Welcome
          </p>

          <h1 class="mt-4 text-4xl md:text-6xl font-bold tracking-tight">
            Placeholder but basically, this is where I'll implement my math stuff. Feel free to admire and interact with.
          </h1>

          <div class="mt-8 flex gap-4">
            <a
              href="#/complex-phasors"
              class="rounded-lg border border-neutral-300 px-5 py-3 font-medium hover:bg-neutral-100"
            >
              Complex Phasor Visualizer
            </a>
          </div>
        </div>
      </section>
    </main>

    ${Footer()}
  `
}