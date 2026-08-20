import p5 from "p5";

import * as helpers from "./helpers.js";

let sketch = null;

export function initUnitCircle() {
    if (sketch) {
        sketch.remove();
    }

    const submitButton = document.getElementById("submitBtn");
    const angleInput = document.getElementById("angleInput");

    const thetaDisplay = document.getElementById("theta");
    const sinDisplay = document.getElementById("sin");
    const cosDisplay = document.getElementById("cos");
    const tanDisplay = document.getElementById("tan");
    const cotDisplay = document.getElementById("cot");
    const secDisplay = document.getElementById("sec");
    const cscDisplay = document.getElementById("csc");

    const state = {
        scale: 180,
        theta: 0,
    };

    let draggingTheta = false;

    function updateDOM() {
        const { theta } = state;

        thetaDisplay.textContent = helpers.formatNumber(theta * (180 / Math.PI)) + "°";

        sinDisplay.textContent = helpers.formatNumber(Math.sin(theta));
        cosDisplay.textContent = helpers.formatNumber(Math.cos(theta));
        tanDisplay.textContent = helpers.formatNumber(helpers.getTan(state));
        cotDisplay.textContent = helpers.formatNumber(helpers.getCot(state));
        secDisplay.textContent = helpers.formatNumber(helpers.getSec(state));
        cscDisplay.textContent = helpers.formatNumber(helpers.getCsc(state));
    }

    updateDOM();

    sketch = new p5((p) => {
        p.setup = () => {
            const canvas = p.createCanvas(800, 800);
            canvas.parent("unitCircleCanvas");
        };

        p.draw = () => {
            p.background("#FFFFFF");
            p.translate(p.width / 2, p.height / 2);

            helpers.drawGrid(p, state);
            helpers.drawAxes(p);
            helpers.drawLabels(p, state);
            helpers.drawRadius(p, state);

            helpers.drawSin(p, state);
            helpers.drawCos(p, state);
            helpers.drawTan(p, state);
            helpers.drawCot(p, state);
            helpers.drawSec(p, state);
            helpers.drawCsc(p, state);

            helpers.plotCircle(p, state);
            helpers.plotTheta(p, state);
        };

        p.mousePressed = () => {
            const point = helpers.polarToScreen(state.theta, state.scale);

            const mouseXCentered = p.mouseX - p.width / 2;
            const mouseYCentered = p.mouseY - p.height / 2;

            const distance = Math.hypot(
                mouseXCentered - point.x,
                mouseYCentered - point.y
            );

            if (distance <= 15) {
                draggingTheta = true;
            }
        };

        p.mouseDragged = () => {
            if(!draggingTheta) return;

            const x = p.mouseX - p.width / 2;
            const y = p.mouseY - p.height / 2;

            state.theta = Math.atan2(-y, x);
            updateDOM();
        };

        p.mouseReleased = () => {
            draggingTheta = false;
        };
    });

    submitButton.addEventListener("click", () => {
        state.theta = 
            Number(angleInput.value) * (Math.PI / 180);

        updateDOM();
    });

}