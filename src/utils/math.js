export async function renderMath(id, latex) {
    const element = document.getElementById(id);

    if (!element) return;

    element.textContent = latex;

    if (window.MathJax?.typesetPromise) {
        await window.MathJax.typesetPromise([element]);
    }
}