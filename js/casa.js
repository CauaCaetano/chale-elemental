import './calma.js';
import { semMovimento, entra } from './viva.js';
const topo = document.querySelector('.topo'), cheio = () => topo.classList.toggle('cheio', scrollY > innerWidth * .06); addEventListener('scroll', cheio, { passive: true }); cheio();
if (!semMovimento) document.documentElement.classList.add('mexe');
entra('.e-b, .e-g, .e-cartas figure, .e-l', '0px 0px -10% 0px');
// As ondas balançam com a rolagem e param no desenho certo quando a página para.
const svg = document.querySelector('.e-linhas');
if (svg && !semMovimento && matchMedia('(min-width:861px)').matches) {
  const O = JSON.parse(svg.dataset.o), fim = Array(41).fill(150), faixas = [...document.querySelectorAll('.e-b')].map(e => [e, +e.dataset.a, +e.dataset.t]), linhas = [...svg.querySelectorAll('polyline')];
  let forca = 1.5, fase = 0, antes = scrollY, vivo = 0;
  const passo = () => { fase += .055; forca *= .972; const parou = forca < .03; if (parou) forca = 0;
    const W = O.map((l, i) => l.map((y, j) => +(y + forca * Math.sin(j * .3 + fase * (i % 2 ? 1 : -1) + i * 1.7) * .8).toFixed(2)));
    for (const [e, i, t] of faixas) { const b = W[i + 1] || fim; e.style.clipPath = `polygon(${[...W[i].map((y, j) => `${j * 2.5}% ${(y - t).toFixed(2)}vw`), ...b.map((y, j) => `${j * 2.5}% ${(y - t).toFixed(2)}vw`).reverse()].join(',')})`; }
    linhas.forEach((l, i) => l.setAttribute('points', W[i].map((y, j) => `${j * 2.5},${y}`).join(' ')));
    vivo = parou ? 0 : requestAnimationFrame(passo); };
  const anda = () => { forca = Math.min(1.6, forca + Math.abs(scrollY - antes) / 420); antes = scrollY; if (!vivo) vivo = requestAnimationFrame(passo); };
  addEventListener('scroll', anda, { passive: true }); vivo = requestAnimationFrame(passo);
}
