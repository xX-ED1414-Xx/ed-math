import { Header } from '../components/Header.js';
import { Footer } from '../components/Footer.js';
import { initUnitCircle } from '../scripts/unit-circle/sketch.js';
import { renderMath } from '../utils/math.js';

const html = String.raw;

export function UnitCircle() {
  return html`
    ${Header()}

    <main class="min-h-screen pt-24 bg-gray-100">
      <section class="max-w-screen mx-auto px-6 py-12 flex flex-col items-center">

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

        <div class="w-full grid grid-cols-[1fr_auto_1fr] gap-8 items-center min-h-screen">
          <!-- Left column | Theta and trig function values -->
          <div class="min-w-0 justify-self-center bg-white p-6 rounded-xl shadow-lg">
            <h2 class="text-lg font-semibold text-gray-900 mb-5">
              Trigonometric Values
            </h2>

            <div class="flex flex-col divide-y divide-gray-100">
              <div class="flex items-center justify-between py-3">
                <span class="text-sm font-medium text-gray-600">θ (Deg)</span>
                <span id="theta" class="text-sm font-semibold text-gray-900 text-right"></span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-sm font-medium text-gray-600">sin(θ)</span>
                <span id="sin" class="text-sm font-semibold text-gray-900 text-right"></span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-sm font-medium text-gray-600">cos(θ)</span>
                <span id="cos" class="text-sm font-semibold text-gray-900 text-right"></span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-sm font-medium text-gray-600">tan(θ)</span>
                <span id="tan" class="text-sm font-semibold text-gray-900 text-right"></span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-sm font-medium text-gray-600">cot(θ)</span>
                <span id="cot" class="text-sm font-semibold text-gray-900 text-right"></span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-sm font-medium text-gray-600">sec(θ)</span>
                <span id="sec" class="text-sm font-semibold text-gray-900 text-right"></span>
              </div>

              <div class="flex items-center justify-between py-3">
                <span class="text-sm font-medium text-gray-600">csc(θ)</span>
                <span id="csc" class="text-sm font-semibold text-gray-900 text-right"></span>
              </div>
            </div>
          </div>

          <!-- Center column | Unit circle -->
          <div
            class="bg-white rounded-xl shadow-lg overflow-hidden"
            id="unitCircleCanvas"
          ></div>

          <!-- Right column -->
          <div class="min-w-0"></div>

        </div>

      </section>
    </main>

    ${Footer()}
  `;
}

UnitCircle.afterRender = () => {
    initUnitCircle();
};