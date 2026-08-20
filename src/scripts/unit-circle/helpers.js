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

    for (let x = start; x <= cols; x += minorStep) {
        const point = mathToScreen(x, 0, scale);
        p.line(point.x, -p.height / 2, point.x, p.height / 2);
    }

    start = Math.ceil(-rows / minorStep) * minorStep;

    for (let y = start; y <= rows; y += minorStep) {
        const point = mathToScreen(0, y, scale);
        p.line(-p.width / 2, point.y, p.width / 2, point.y);
    }

    // Major grid
    p.stroke("#D0D0D0");

    start = Math.ceil(-cols / majorStep) * majorStep;

    for (let x = start; x <= cols; x += majorStep) {
        const point = mathToScreen(x, 0, scale);
        p.line(point.x, -p.height / 2, point.x, p.height / 2);
    }

    start = Math.ceil(-rows / majorStep) * majorStep;

    for (let y = start; y <= rows; y += majorStep) {
        const point = mathToScreen(0, y, scale);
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

    for (let x = start; x <= cols; x += step) {
        if (Math.abs(x) < 1e-10) continue;

        const point = mathToScreen(x, 0, scale);
        p.text(Number(x.toFixed(10)), point.x, point.y + 15);
    }

    p.textAlign(p.RIGHT, p.CENTER);

    start = Math.ceil(-rows / step) * step;

    for (let y = start; y <= rows; y += step) {
        if (Math.abs(y) < 1e-10) continue;

        const point = mathToScreen(0, y, scale);
        p.text(Number(y.toFixed(10)), point.x, point.y + 15);
    }
}

export function drawAxes(p) {
    p.stroke("#000000");
    p.strokeWeight(2);

    p.line(-p.width / 2, 0, p.width / 2, 0);
    p.line(0, -p.height / 2, 0, p.height / 2);
}

export function drawRadius(p, state) {
    const point = polarToScreen(state.theta, state.scale);
    
        p.stroke("#000000");
        p.strokeWeight(2);
    
        p.line(0, 0, point.x, point.y);
}

export function drawSin(p, state) {
    const point = polarToScreen(state.theta, state.scale);

    p.stroke("#FF0000");
    p.strokeWeight(2);

    p.line(point.x, 0, point.x, point.y);
}

export function drawCos(p, state) {
    const point = polarToScreen(state.theta, state.scale);

    p.stroke("#0000FF");
    p.strokeWeight(2);

    p.line(0, point.y, point.x, point.y);
}

export function drawTan(p, state) {
    if (Math.abs(Math.cos(state.theta)) < 1e-10) {
        return;
    }

    let sec = 0;
    sec = (1 / Math.cos(state.theta)) * state.scale;

    const point = polarToScreen(state.theta, state.scale);

    p.stroke("#00FF00");
    p.strokeWeight(2);

    p.line(point.x, point.y, sec, 0);
}

export function drawCot(p, state) {
    if (Math.abs(Math.sin(state.theta)) < 1e-10) {
        return;
    }

    let csc = 0;
    csc = (1 / Math.sin(state.theta)) * state.scale;

    const point = polarToScreen(state.theta, state.scale);

    p.stroke("#FFFF00");
    p.strokeWeight(2);

    p.line(point.x, point.y, 0, -csc);
}

export function drawSec(p, state) {
    if (Math.abs(Math.cos(state.theta)) < 1e-10) {
        return;
    }

    let sec = 0;
    sec = (1 / Math.cos(state.theta)) * state.scale;

    const point = polarToScreen(state.theta, state.scale);

    p.stroke("#FF00FF");
    p.strokeWeight(2);

    p.line(0, 0, sec, 0);
}

export function drawCsc(p, state) {
    if (Math.abs(Math.sin(state.theta)) < 1e-10) {
        return;
    }
    
    let csc = 0;
    csc = (1 / Math.sin(state.theta)) * state.scale;

    p.stroke("#00FFFF");
    p.strokeWeight(2);

    p.line(0, 0, 0, -csc);
}

export function plotCircle(p, state) {
    const { scale } = state;

    p.noFill();
    p.stroke("#000000");
    p.strokeWeight(4);

    p.circle(0, 0, 2 * scale);
}

export function plotTheta(p, state) {
    const point = polarToScreen(state.theta, state.scale);

    if (point.x === 0 && point.y === 0) {
        return;
    }

    p.fill("#FFFFFF");
    p.stroke("#000000");
    p.strokeWeight(4);

    p.circle(point.x, point.y, 10);
}

export function mathToScreen(x, y, scale) {
    return {
        x: x * scale,
        y: -y * scale,
    };
}

export function polarToScreen(angle, scale) {
    const x = Math.cos(angle);
    const y = Math.sin(angle);

    return {
        x: x * scale,
        y: -y * scale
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

export function getTan(state) {
    const cos = Math.cos(state.theta);

    if (Math.abs(cos) < 1e-10) {
        return undefined;
    }

    return Math.sin(state.theta) / cos;
}

export function getCot(state) {
    const sin = Math.sin(state.theta);

    if (Math.abs(sin) < 1e-10) {
        return undefined;
    }

    return Math.cos(state.theta) / sin;
}

export function getSec(state) {
    const cos = Math.cos(state.theta);

    if (Math.abs(cos) < 1e-10) {
        return undefined;
    }

    return 1 / cos;
}

export function getCsc(state) {
    const sin = Math.sin(state.theta);

    if (Math.abs(sin) < 1e-10) {
        return undefined;
    }

    return 1 / sin;
}

export function formatNumber(value) {
    if (value === undefined) {
        return "Undefined";
    }
    
    return Number(value.toFixed(4));
}