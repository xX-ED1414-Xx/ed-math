import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';
import { initComplexPhasor } from '../scripts/complex-phasor/sketch.js';
import { renderMath } from '../utils/math.js';

const html = String.raw;

export function ComplexPhasor() {
  return html`
    ${Header()}

    <main class="min-h-screen pt-24 bg-gray-100">
      <section class="max-w-6xl mx-auto px-6 py-12 flex flex-col items-center">

        <h1 class="text-4xl font-bold text-black mb-2">
          Complex Phasor Visualizer
        </h1>

        <p
          id="equation"
          class="text-lg text-gray-600 mb-8"
        ></p>

        <div class="flex flex-wrap justify-center gap-4 bg-white p-6 rounded-xl shadow-lg mb-8">

          <div class="flex flex-col gap-1">
            <label class="text-sm text-gray-600">r | Radius</label>
            <input
              type="number"
              id="radiusInput"
              value="1"
              class="w-44 p-2 border rounded-lg"
            >
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-sm text-gray-600">ω | Frequency (Hz)</label>
            <input
              type="number"
              id="frequencyInput"
              value="1"
              step="0.1"
              class="w-44 p-2 border rounded-lg"
            >
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-sm text-gray-600">t | Time (seconds)</label>
            <input
              type="number"
              id="timeInput"
              value="0"
              step="0.1"
              class="w-44 p-2 border rounded-lg"
            >
          </div>

          <div class="flex flex-col gap-1">
            <label class="text-sm text-gray-600">φ | Initial Phase (radians)</label>
            <input
              type="number"
              id="phiInput"
              value="0"
              step="0.1"
              class="w-44 p-2 border rounded-lg"
            >
          </div>

          <div class="flex items-end">
            <button
              id="submitBtn"
              class="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Animate
            </button>
          </div>

        </div>

        <div
          id="phasorCanvas"
          class="bg-white rounded-xl shadow-lg overflow-hidden"
        ></div>

      </section>
    </main>

    ${Footer()}
  `;
}

ComplexPhasor.afterRender = () => {
    initComplexPhasor();

    renderMath(
        "equation",
        String.raw`\(
re^{i(\omega t+\phi)}
\)`
    );
};