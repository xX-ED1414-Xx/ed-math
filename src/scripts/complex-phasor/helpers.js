export function drawGrid(p, state) {
    const { scale } = state;

    const cols = Math.ceil((p.width / 2) / scale);
    const rows = Math.ceil((p.height / 2) / scale);

    const majorStep = getStep(scale);
    const minorStep = majorStep / 5;

    // Minor grid
    p.stroke("#F0F0F0");
    p.strokeWeight(1);

    let start = Math.ceil(-cols / minorStep) * minorStep;
    for (let a = start; a <= cols; a += minorStep) {
        const point = mathToScreen(a, 0, scale);
        p.line(point.x, -p.height / 2, point.x, p.height / 2);
    }

    start = Math.ceil(-rows / minorStep) * minorStep;
    for (let bi = start; bi <= rows; bi += minorStep) {
        const point = mathToScreen(0, bi, scale);
        p.line(-p.width / 2, point.y, p.width / 2, point.y);
    }

    // Major grid
    p.stroke("#D0D0D0");

    start = Math.ceil(-cols / majorStep) * majorStep;
    for (let a = start; a <= cols; a += majorStep) {
        const point = mathToScreen(a, 0, scale);
        p.line(point.x, -p.height / 2, point.x, p.height / 2);
    }

    start = Math.ceil(-rows / majorStep) * majorStep;
    for (let bi = start; bi <= rows; bi += majorStep) {
        const point = mathToScreen(0, bi, scale);
        p.line(-p.width / 2, point.y, p.width / 2, point.y);
    }
}

export function drawLabels(p, state) {
    const { scale } = state;

    p.fill("#000000");
    p.noStroke();
    p.textSize(14);

    const cols = Math.ceil((p.width / 2) / scale);
    const rows = Math.ceil((p.height / 2) / scale);

    const step = getStep(scale);

    p.textAlign(p.CENTER, p.CENTER);

    let start = Math.ceil(-cols / step) * step;

    for (let a = start; a <= cols; a += step) {
        if (Math.abs(a) < 1e-10) continue;

        const point = mathToScreen(a, 0, scale);
        p.text(Number(a.toFixed(10)), point.x, point.y + 15);
    }

    p.textAlign(p.RIGHT, p.CENTER);

    start = Math.ceil(-rows / step) * step;

    for (let bi = start; bi <= rows; bi += step) {
        if (Math.abs(bi) < 1e-10) continue;

        const value = Number(bi.toFixed(10));

        let label;

        if (value === 1) label = "i";
        else if (value === -1) label = "-i";
        else label = `${value}i`;

        const point = mathToScreen(0, value, scale);
        p.text(label, point.x - 8, point.y);
    }
}

export function drawAxes(p) {
    p.stroke("#000000");
    p.strokeWeight(2);

    p.line(-p.width / 2, 0, p.width / 2, 0);
    p.line(0, -p.height / 2, 0, p.height / 2);
}

export function drawRadius(p, state) {
    const point = polarToScreen(state.radius, state.thetaDisplay, state.scale);

    p.stroke("#000000");
    p.strokeWeight(2);

    p.line(0, 0, point.x, point.y);
}

export function drawSin(p, state) {
    const point = polarToScreen(state.radius, state.thetaDisplay, state.scale);

    p.stroke("#FF0000");
    p.strokeWeight(2);

    p.line(point.x, 0, point.x, point.y);
}

export function drawCos(p, state) {
    const point = polarToScreen(state.radius, state.thetaDisplay, state.scale);

    p.stroke("#0000FF");
    p.strokeWeight(2);

    p.line(0, point.y, point.x, point.y);
}

export function plotCircle(p, state) {
    p.noFill();
    p.stroke("#000000");
    p.strokeWeight(4);

    p.circle(0, 0, state.radius * 2 * state.scale);
}

export function plotPhi(p, state) {
    const point = polarToScreen(state.radius, state.phi, state.scale);

    if (point.a === 0 && point.bi === 0) {
        return;
    }

    p.fill("#FFFFFF");
    p.stroke("#FF0000");
    p.strokeWeight(4);

    p.circle(point.x, point.y, 10);
}

export function plotTheta(p, state) {
    const point = polarToScreen(state.radius, state.thetaDisplay, state.scale);

    if (point.a === 0 && point.bi === 0) {
        return;
    }

    p.fill("#FFFFFF");
    p.stroke("#0000FF");
    p.strokeWeight(4);

    p.circle(point.x, point.y, 10);
}

export function mathToScreen(a, bi, scale) {
    return {
        x: a * scale,
        y: -bi * scale
    };
}

export function polarToScreen(radius, angle, scale) {
    const a = radius * Math.cos(angle);
    const bi = radius * Math.sin(angle);

    return {
        a,
        bi,
        x: a * scale,
        y: -bi * scale
    };
}

export function getStep(scale) {
    const targetPixels = 60;
    const rawStep = targetPixels / scale;

    const power = 10 ** Math.floor(Math.log10(rawStep));
    const fraction = rawStep / power;

    if (fraction <= 1) return power;
    if (fraction <= 2) return 2 * power;
    if (fraction <= 5) return 5 * power;

    return 10 * power;
}