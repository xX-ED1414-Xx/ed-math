import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';
import { initUnitCircle } from '../scripts/unit-circle/sketch.js';
import { renderMath } from '../utils/math.js';

const html = String.raw;

export function UnitCircle() {
  return html`
    ${Header()}

    <main class="min-h-screen pt-24 bg-gray-100">
      <section class="max-w-6xl mx-auto px-6 py-12 flex flex-col items-center">

        <h1 class="text-4xl font-bold text-black mb-2 pb-12">
          Unit Circle
        </h1>

        <div class="flex flex-wrap justify-center gap-4 bg-white p-6 rounded-xl shadow-lg mb-8">
          <div class="flex flex-col gap-1">
            <label class="text-sm text-gray-600">Input Angle (Degrees)</label>
              <input
                type="number"
                id="angleInput"
                value="0"
                class="w-44 p-2 border rounded-lg"
              >
          </div>

        <div class="flex items-end">
            <button
              id="submitBtn"
              class="px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Submit
            </button>
          </div>
        </div>

        <div class="grid grid-cols-[1fr_auto_1fr] items-center min-h-screen">
          <!-- Trig function values -->
          <div class="flex flex-col gap-4 bg-white p-6 rounded-xl shadow-lg justify-self-end mr-8">
            <div class="flex flex-row gap-1">
              <label class="text-sm text-gray-600">Test 1</label>
            </div>

            <div class="flex flex-row gap-1">
              <label class="text-sm text-gray-600">Test 2</label>
            </div>

          </div>

          <!-- Unit circle -->
          <div
            id="unitCircleCanvas"
            class="bg-white rounded-xl shadow-lg overflow-hidden"
          ></div>

          <!-- Empty right column -->
          <div></div>

        </div>

      </section>
    </main>

    ${Footer()}
  `;
}

UnitCircle.afterRender = () => {
    initUnitCircle();
};