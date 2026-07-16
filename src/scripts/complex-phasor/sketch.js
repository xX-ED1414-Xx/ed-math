import p5 from "p5";

import {
    drawGrid,
    drawAxes,
    drawLabels,
    drawRadius,
    drawSin,
    drawCos,
    plotCircle,
    plotPhi,
    plotTheta
} from "./helpers.js";

const CIRCLE_SCREEN_RADIUS = 360;

let sketch = null;

export function initComplexPhasor() {
    if (sketch) {
        sketch.remove();
    }

    const submitButton = document.getElementById("submitBtn");
    const radiusInput = document.getElementById("radiusInput");
    const frequencyInput = document.getElementById("frequencyInput");
    const timeInput = document.getElementById("timeInput");
    const phiInput = document.getElementById("phiInput");

    const state = {
        scale: 40,
        startTime: 0,

        radius: 0,
        frequency: 0,
        time: 0,
        phi: 0,
        theta: 0,
        thetaDisplay: 0
    };

    sketch = new p5((p) => {

        p.setup = () => {

            const canvas = p.createCanvas(800, 800);
            canvas.parent("phasorCanvas");
        };

        p.draw = () => {

            p.background("#FFFFFF");

            p.translate(p.width / 2, p.height / 2);

            drawGrid(p, state);
            drawAxes(p);
            drawLabels(p, state);

            drawRadius(p, state);
            drawSin(p, state);
            drawCos(p, state);

            plotCircle(p, state);
            plotPhi(p, state);
            plotTheta(p, state);

            const elapsed = (p.millis() - state.startTime) / 1000;

            if (state.time === 0) {
                state.thetaDisplay =
                    state.phi + state.frequency * elapsed;
            }
            else {
                state.thetaDisplay =
                    state.phi +
                    state.frequency * Math.min(elapsed, state.time);
            }
        };

    });

    submitButton.addEventListener("click", () => {

        state.radius = Number(radiusInput.value);

        state.frequency =
            Number(frequencyInput.value) * Math.PI * 2;

        state.time = Number(timeInput.value);

        state.phi = Number(phiInput.value);

        state.scale =
            CIRCLE_SCREEN_RADIUS / state.radius;

        state.theta =
            state.phi +
            state.frequency * state.time;

        state.thetaDisplay = state.phi;

        state.startTime = sketch.millis();

    });

}