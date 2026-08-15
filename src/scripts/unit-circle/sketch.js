import p5 from "p5";

import {
    drawGrid,
    drawAxes,
    drawLabels,
    drawRadius,

    drawSin,
    drawCos,
    drawTan,
    drawCot,
    drawSec,
    drawCsc,

    plotCircle,
    plotTheta,

    polarToScreen,
} from "./helpers.js";

let sketch = null;

export function initUnitCircle() {
    if (sketch) {
        sketch.remove();
    }

    const submitButton = document.getElementById("submitBtn");

    const state = {
        scale: 180,
        theta: 0,
    };

    let draggingTheta = false;

    sketch = new p5((p) => {
        p.setup = () => {
            const canvas = p.createCanvas(800, 800);
            canvas.parent("unitCircleCanvas");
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
            drawTan(p, state);
            drawCot(p, state);
            drawSec(p, state);
            drawCsc(p, state);

            plotCircle(p, state);
            plotTheta(p, state);
        };

        p.mousePressed = () => {
            const point = polarToScreen(state.theta, state.scale);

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

        };

        p.mouseReleased = () => {
            draggingTheta = false;
        };
    });

    submitButton.addEventListener("click", () => {

        state.theta = 
            Number(angleInput.value) * (Math.PI / 180);
    });
}