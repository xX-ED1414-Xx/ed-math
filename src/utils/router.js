import { Home } from '../pages/Home.js';
import { ComplexPhasor } from '../pages/ComplexPhasor.js';
import { UnitCircle } from '../pages/UnitCircle.js';

const app = document.querySelector('#app');

const routes = {
  '/': Home,
  '/complex-phasors': ComplexPhasor,
  '/unit-circle': UnitCircle,
};

export function router() {
    const path = window.location.hash.slice(1) || '/';
    const page = routes[path] || Home;

    app.innerHTML = page();
    page.afterRender?.();
}