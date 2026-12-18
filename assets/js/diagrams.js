/* Diagramas vetoriais originais (SVG) — imagery do curso.
   Chaves usadas por <figure data-fig="..."></figure> nas lições e na enciclopédia. */
(function () {
  const C = {
    sea: '#dbeafe', seaLine: '#2563eb', hull: '#f1f5f9', hullLine: '#334155',
    deck: '#e2e8f0', keel: '#475569', live: '#60a5fa', dead: '#e5e7eb',
    red: '#dc2626', green: '#16a34a', ink: '#0f172a', dim: '#b45309', label: '#1e293b'
  };

  // Vista de cima (planta) — direções e lados
  const boatTop = `
  <svg viewBox="0 0 460 600" xmlns="http://www.w3.org/2000/svg" class="fig" role="img" aria-label="Vista de cima de uma embarcação com as direções e lados">
    <rect x="0" y="0" width="460" height="600" fill="transparent"/>
    <!-- casco -->
    <path d="M230 46 C 300 120, 322 220, 318 300 C 316 410, 306 500, 298 544 L 162 544 C 154 500, 144 410, 142 300 C 138 220, 160 120, 230 46 Z"
          fill="${C.hull}" stroke="${C.hullLine}" stroke-width="2.5"/>
    <!-- convés interior -->
    <path d="M230 86 C 288 150, 304 230, 300 300 C 298 400, 290 476, 284 516 L 176 516 C 170 476, 162 400, 160 300 C 156 230, 172 150, 230 86 Z"
          fill="${C.deck}" stroke="#cbd5e1" stroke-width="1.4"/>
    <!-- linha de centro -->
    <line x1="230" y1="60" x2="230" y2="540" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="7 6"/>
    <!-- través -->
    <line x1="150" y1="300" x2="310" y2="300" stroke="#0e7490" stroke-width="1.6" stroke-dasharray="4 4"/>
    <path d="M150 300 l 10 -5 v10 z" fill="#0e7490"/><path d="M310 300 l -10 -5 v10 z" fill="#0e7490"/>
    <text x="330" y="296" font-size="13" fill="#0e7490" font-weight="700">través</text>
    <text x="330" y="312" font-size="10" fill="#0e7490">(90° ao eixo)</text>
    <!-- luzes de navegação -->
    <circle cx="150" cy="210" r="7" fill="${C.red}" stroke="#fff" stroke-width="1.5"/>
    <circle cx="310" cy="210" r="7" fill="${C.green}" stroke="#fff" stroke-width="1.5"/>
    <!-- rótulos principais -->
    <text x="230" y="30" text-anchor="middle" font-size="15" font-weight="800" fill="${C.ink}">PROA</text>
    <text x="230" y="575" text-anchor="middle" font-size="15" font-weight="800" fill="${C.ink}">POPA</text>
    <text x="36" y="206" font-size="13" font-weight="700" fill="${C.red}">BOMBORDO</text>
    <text x="52" y="222" font-size="10" fill="${C.red}">(BB · esquerda · encarnado)</text>
    <text x="356" y="206" font-size="13" font-weight="700" fill="${C.green}">ESTIBORDO</text>
    <text x="360" y="222" font-size="10" fill="${C.green}">(EB · direita · verde)</text>
    <!-- amura / alheta -->
    <text x="300" y="150" font-size="11" font-style="italic" fill="${C.label}">amura EB</text>
    <line x1="298" y1="154" x2="286" y2="168" stroke="${C.label}" stroke-width="1"/>
    <text x="300" y="470" font-size="11" font-style="italic" fill="${C.label}">alheta EB</text>
    <line x1="298" y1="466" x2="288" y2="452" stroke="${C.label}" stroke-width="1"/>
    <!-- boca -->
    <line x1="142" y1="340" x2="318" y2="340" stroke="${C.dim}" stroke-width="1.3"/>
    <path d="M142 340 l 10 -5 v10 z" fill="${C.dim}"/><path d="M318 340 l -10 -5 v10 z" fill="${C.dim}"/>
    <text x="230" y="356" text-anchor="middle" font-size="12" font-weight="700" fill="${C.dim}">boca (largura)</text>
    <!-- comprimento -->
    <line x1="400" y1="46" x2="400" y2="544" stroke="${C.dim}" stroke-width="1.3"/>
    <path d="M400 46 l -5 10 h10 z" fill="${C.dim}"/><path d="M400 544 l -5 -10 h10 z" fill="${C.dim}"/>
    <text x="414" y="300" font-size="12" font-weight="700" fill="${C.dim}" transform="rotate(90 414 300)" text-anchor="middle">comprimento (LOA)</text>
  </svg>`;

  // Vista de lado (perfil) — estrutura, obras vivas/mortas, dimensões
  const boatSide = `
  <svg viewBox="0 0 620 340" xmlns="http://www.w3.org/2000/svg" class="fig" role="img" aria-label="Vista de lado de uma embarcação com a estrutura e dimensões">
    <rect x="0" y="0" width="620" height="340" fill="transparent"/>
    <!-- mar / linha de água -->
    <rect x="40" y="206" width="540" height="96" fill="${C.sea}" opacity="0.5"/>
    <line x1="40" y1="206" x2="580" y2="206" stroke="${C.seaLine}" stroke-width="1.6" stroke-dasharray="7 5"/>
    <text x="46" y="200" font-size="11" fill="${C.seaLine}" font-weight="700">linha de água</text>
    <!-- obras vivas (abaixo da LA) -->
    <path d="M120 206 L 512 206 C 520 232, 500 252, 470 256 L 150 256 C 128 254, 118 232, 120 206 Z"
          fill="${C.live}" opacity="0.55"/>
    <!-- casco (contorno) -->
    <path d="M110 120 L 300 108 C 420 104, 500 110, 540 120 C 556 150, 548 190, 512 206
             C 520 232, 500 252, 470 256 L 150 256 C 126 254, 112 232, 112 206
             L 110 150 Z"
          fill="none" stroke="${C.hullLine}" stroke-width="2.6"/>
    <!-- convés -->
    <line x1="112" y1="120" x2="540" y2="120" stroke="${C.hullLine}" stroke-width="1.6"/>
    <!-- cabine -->
    <rect x="250" y="78" width="150" height="42" rx="5" fill="${C.deck}" stroke="${C.hullLine}" stroke-width="1.6"/>
    <text x="325" y="103" text-anchor="middle" font-size="11" font-weight="600" fill="${C.label}">cabine</text>
    <!-- quilha -->
    <path d="M150 256 L 470 256" stroke="${C.keel}" stroke-width="5" stroke-linecap="round"/>
    <!-- leme + hélice (popa, à esquerda) -->
    <path d="M108 210 l -14 6 v 30 l 14 4 z" fill="${C.keel}"/>
    <g stroke="${C.keel}" stroke-width="2.4"><line x1="150" y1="244" x2="128" y2="240"/></g>
    <circle cx="124" cy="240" r="9" fill="none" stroke="${C.keel}" stroke-width="2.4"/>
    <line x1="124" y1="231" x2="124" y2="249" stroke="${C.keel}" stroke-width="2.4"/>
    <!-- rótulos com guias -->
    <text x="560" y="116" font-size="11" font-weight="700" fill="${C.ink}">PROA →</text>
    <text x="34" y="150" font-size="11" font-weight="700" fill="${C.ink}">← POPA</text>
    <text x="44" y="252" font-size="10" fill="${C.label}">espelho de popa</text>
    <line x1="92" y1="246" x2="72" y2="250" stroke="${C.label}" stroke-width="1"/>
    <text x="150" y="300" font-size="11" font-style="italic" fill="${C.keel}">quilha</text>
    <line x1="176" y1="290" x2="210" y2="258" stroke="${C.keel}" stroke-width="1"/>
    <text x="96" y="285" font-size="10" fill="${C.keel}">leme + hélice</text>
    <line x1="118" y1="278" x2="124" y2="250" stroke="${C.keel}" stroke-width="1"/>
    <text x="300" y="150" font-size="11" font-weight="700" fill="#1d4ed8">obras vivas</text>
    <text x="300" y="164" font-size="9" fill="#1d4ed8">(abaixo da água)</text>
    <text x="410" y="96" font-size="11" font-weight="700" fill="#475569">obras mortas</text>
    <text x="410" y="109" font-size="9" fill="#475569">(acima da água)</text>
    <!-- calado -->
    <line x1="360" y1="206" x2="360" y2="256" stroke="${C.dim}" stroke-width="1.3"/>
    <path d="M360 206 l -5 10 h10 z" fill="${C.dim}"/><path d="M360 256 l -5 -10 h10 z" fill="${C.dim}"/>
    <text x="368" y="236" font-size="11" font-weight="700" fill="${C.dim}">calado</text>
    <!-- pontal -->
    <line x1="500" y1="120" x2="500" y2="206" stroke="#0e7490" stroke-width="1.3"/>
    <path d="M500 120 l -5 10 h10 z" fill="#0e7490"/><path d="M500 206 l -5 -10 h10 z" fill="#0e7490"/>
    <text x="508" y="170" font-size="11" font-weight="700" fill="#0e7490">pontal</text>
  </svg>`;

  window.FIGS = { 'boat-top': boatTop, 'boat-side': boatSide };
})();
