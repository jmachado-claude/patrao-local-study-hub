/* Curso — módulos e lições. Lições de 5–10 min com "check" no fim.
   body: HTML com <a class="term" data-term="id"> e <figure data-fig="chave">.
   check / exam: [{ q, options:[], answer:index, why }]. */
(function () {
  const m1 = {
    id:'m1', n:1, title:'A Embarcação & Nomenclatura', status:'ready',
    summary:'Falar a língua do mar: direções, lados, estrutura, dimensões, cascos e propulsão.',
    lessons:[
      { id:'m1l1', title:'Direções e lados a bordo', minutes:6,
        objetivo:'Nomear sem hesitar as direções e os lados de uma embarcação.',
        body:`<p>A bordo não se diz "esquerda" e "direita" — depende de para onde a pessoa está virada. Usam-se termos fixos ao barco.</p>
        <p>A frente é a <a class="term" data-term="proa">proa</a> e a traseira é a <a class="term" data-term="popa">popa</a>. Virado da popa para a proa, o teu lado esquerdo é <a class="term" data-term="bombordo">bombordo</a> (luz <strong style="color:#f87171">encarnada</strong>) e o direito é <a class="term" data-term="estibordo">estibordo</a> (luz <strong style="color:#4ade80">verde</strong>). A reta que os separa é a <a class="term" data-term="linha-de-centro">linha de centro</a>.</p>
        <figure data-fig="boat-top"></figure>
        <p>Para direções relativas: <a class="term" data-term="vante">a vante</a> é para a frente, <a class="term" data-term="re">a ré</a> para trás, e o <a class="term" data-term="traves">través</a> é exatamente a 90° (pelo lado). Entre a proa e o través fica a <a class="term" data-term="amura">amura</a>; entre o través e a popa, a <a class="term" data-term="alheta">alheta</a>.</p>`,
        exemplo:`<p>«Vento pela <strong>amura</strong> de estibordo» → o vento vem da direita, a cerca de 45° da proa. «Contacto pelo <strong>través</strong> de bombordo» → está a 90°, à tua esquerda.</p>`,
        check:[
          { q:'Qual é a cor da luz de navegação de bombordo?', options:['Verde','Encarnada','Branca','Amarela'], answer:1, why:'Bombordo (lado esquerdo) = luz encarnada; estibordo (direito) = verde.' },
          { q:'Um objeto "pelo través" está a que ângulo do eixo da embarcação?', options:['0° (à proa)','45°','90°','180° (à popa)'], answer:2, why:'O través é perpendicular ao eixo longitudinal — 90°.' },
          { q:'A zona do costado entre a proa e o través chama-se…', options:['Alheta','Amura','Espelho','Quilha'], answer:1, why:'Amura = junto à proa; alheta = junto à popa.' }
        ] },
      { id:'m1l2', title:'Estrutura e casco', minutes:7,
        objetivo:'Identificar as peças principais do casco e da estrutura.',
        body:`<p>O corpo flutuante é o <a class="term" data-term="casco">casco</a>. Por baixo corre a sua espinha dorsal, a <a class="term" data-term="quilha">quilha</a>, reforçada por costelas transversais, as <a class="term" data-term="caverna">cavernas</a>. À frente, a <a class="term" data-term="roda-de-proa">roda de proa</a>; atrás, o <a class="term" data-term="espelho-de-popa">espelho de popa</a>.</p>
        <p>A superfície lateral é o <a class="term" data-term="costado">costado</a>; por cima anda-se no <a class="term" data-term="conves">convés</a>, cuja aresta é a <a class="term" data-term="borda">borda</a> (às vezes prolongada por uma <a class="term" data-term="borda-falsa">borda-falsa</a>). Um compartimento fechado acima do convés é a <a class="term" data-term="cabine">cabine</a>.</p>
        <figure data-fig="boat-side"></figure>
        <p>A <a class="term" data-term="linha-de-agua">linha de água</a> separa as <a class="term" data-term="obras-vivas">obras vivas</a> (submersas) das <a class="term" data-term="obras-mortas">obras mortas</a> (emersas).</p>`,
        exemplo:`<p>O <em>antifouling</em> (tinta anti-incrustante) aplica-se só nas <strong>obras vivas</strong> — a parte que fica sempre debaixo de água.</p>`,
        check:[
          { q:'A parte do casco abaixo da linha de água chama-se…', options:['Obras mortas','Obras vivas','Borda-falsa','Pontal'], answer:1, why:'Obras vivas = submersas; obras mortas = acima da linha de água.' },
          { q:'O painel que fecha o casco na popa é o…', options:['Roda de proa','Espelho de popa','Costado','Convés'], answer:1, why:'O espelho de popa fecha a popa; nele monta-se muitas vezes o fora de borda.' },
          { q:'As "costelas" transversais que dão forma ao casco são…', options:['Quilhas','Cavernas','Bordas','Amuras'], answer:1, why:'As cavernas são os elementos estruturais transversais do casco.' }
        ] },
      { id:'m1l3', title:'Dimensões que importam', minutes:6,
        objetivo:'Saber o que são LOA, boca, calado e pontal — e por que importam.',
        body:`<p>Quatro medidas aparecem a toda a hora. O <a class="term" data-term="comprimento-fora-a-fora">comprimento fora a fora</a> (LOA) é o total de extremo a extremo — conta para lugares de marina e taxas. A <a class="term" data-term="boca">boca</a> é a largura máxima.</p>
        <p>A medida de segurança é o <a class="term" data-term="calado">calado</a>: quanto o casco desce abaixo da <a class="term" data-term="linha-de-agua">linha de água</a>. Define a água mínima para não encalhar. Não confundir com o <a class="term" data-term="pontal">pontal</a>, que é a altura do casco da quilha ao convés.</p>
        <figure data-fig="boat-side"></figure>`,
        exemplo:`<p>Calado de 1,8 m e a carta dá sonda 2,0 m na baixa-mar: com a maré a descer, a folga é só 0,2 m — arriscado. Soma sempre a altura de maré à sonda e compara com o calado.</p>`,
        check:[
          { q:'Que dimensão diz a água mínima para não encalhar?', options:['Boca','Pontal','Calado','LOA'], answer:2, why:'O calado é a profundidade do casco abaixo da linha de água.' },
          { q:'A largura máxima da embarcação é a…', options:['Boca','Pontal','Alheta','Quilha'], answer:0, why:'Boca = largura máxima, de bordo a bordo.' },
          { q:'O pontal mede…', options:['O comprimento total','A altura do casco (quilha ao convés)','A profundidade abaixo da água','A largura'], answer:1, why:'Pontal é a altura do casco; o calado é a parte abaixo da água.' }
        ] },
      { id:'m1l4', title:'Tipos de casco', minutes:6,
        objetivo:'Distinguir deslocamento, planeio e multicascos.',
        body:`<p>Pela forma como vencem a água, há <a class="term" data-term="deslocamento">cascos de deslocamento</a> — "empurram" a água e têm uma velocidade máxima prática (velocidade de casco); são os veleiros e embarcações pesadas — e <a class="term" data-term="planeio">cascos de planeio</a>, que a alta velocidade deslizam sobre a esteira. Entre os dois está o <a class="term" data-term="semi-planeio">semi-planeio</a>.</p>
        <p>Pelo número de cascos, há <a class="term" data-term="monocasco">monocascos</a> e <a class="term" data-term="multicasco">multicascos</a> (catamarãs e trimarãs), estes com grande estabilidade de forma.</p>`,
        exemplo:`<p>Forçar o motor num casco de <strong>deslocamento</strong> para passar a sua velocidade de casco só gasta combustível e levanta uma onda enorme — não acelera. Um casco de <strong>planeio</strong>, esse, "salta" para cima da água e ganha velocidade.</p>`,
        check:[
          { q:'Um veleiro pesado é tipicamente um casco de…', options:['Planeio','Deslocamento','Efeito de solo','Hidrofólio'], answer:1, why:'Cascos pesados navegam em deslocamento, limitados pela velocidade de casco.' },
          { q:'Um catamarã é um…', options:['Monocasco','Multicasco','Casco de deslocamento puro','Semi-rígido'], answer:1, why:'Catamarã = dois cascos = multicasco.' }
        ] },
      { id:'m1l5', title:'Governo e motor', minutes:8,
        objetivo:'Perceber como a embarcação guina e como classificar o motor.',
        body:`<p>A embarcação guina com o <a class="term" data-term="leme">leme</a>: orientado, desvia a água que passa por ele — por isso precisa de <em>seguimento</em> (água a passar) para ter efeito. O impulso vem da <a class="term" data-term="helice">hélice</a>, que ao rodar também produz o <a class="term" data-term="efeito-evolutivo">efeito evolutivo</a> (a popa "puxa" para um bordo), precioso nas manobras lentas. Acelerar demais pode causar <a class="term" data-term="cavitacao">cavitação</a>.</p>
        <p>O motor pode ser <a class="term" data-term="fora-de-borda">fora de borda</a> (no espelho de popa, orientável) ou <a class="term" data-term="dentro-de-borda">dentro de borda</a> (interior, ligado por <a class="term" data-term="veio">veio</a> ou rabeta). E pode ser a <a class="term" data-term="dois-tempos">2 tempos</a> ou a <a class="term" data-term="quatro-tempos">4 tempos</a>. Antes de largar, confirma a <a class="term" data-term="refrigeracao">refrigeração</a>.</p>`,
        exemplo:`<p>A encostar devagar, o <strong>efeito evolutivo</strong> de uma hélice de passo à direita leva a popa a estibordo em marcha-atrás — usa isso a teu favor para "colar" a popa ao cais.</p>`,
        check:[
          { q:'Para o leme funcionar é preciso…', options:['Acelerar ao máximo','Que haja água a passar por ele (seguimento)','Levantar o motor','Fechar a refrigeração'], answer:1, why:'O leme atua sobre o fluxo de água; sem seguimento, não governa.' },
          { q:'Um motor montado no espelho de popa, orientável, é…', options:['Dentro de borda','Fora de borda','Um veio','Uma rabeta'], answer:1, why:'O fora de borda monta-se no espelho de popa e orienta-se para governar.' },
          { q:'Antes de largar, uma verificação essencial do motor é…', options:['A cor do casco','A saída de água de refrigeração','A boca','O pontal'], answer:1, why:'Sem saída de água de refrigeração ("xixi"), o motor sobreaquece.' }
        ] }
    ],
    exam:[
      { q:'Olhando da popa para a proa, estibordo é o lado…', options:['Esquerdo','Direito','Da frente','De trás'], answer:1, why:'Estibordo = direito (luz verde).' },
      { q:'A "espinha dorsal" longitudinal na base do casco é a…', options:['Caverna','Quilha','Borda','Amura'], answer:1, why:'A quilha corre ao longo da base do casco.' },
      { q:'O calado é…', options:['A largura máxima','A altura do casco','A profundidade do casco abaixo da linha de água','O comprimento total'], answer:2, why:'Calado = parte submersa; define a água mínima para não encalhar.' },
      { q:'As obras mortas são…', options:['A parte submersa','A parte acima da linha de água','A quilha','O leme'], answer:1, why:'Obras mortas = acima da linha de água; obras vivas = abaixo.' },
      { q:'Um casco que a alta velocidade desliza sobre a esteira é de…', options:['Deslocamento','Planeio','Lastro','Multicasco'], answer:1, why:'Planeio: sobe e desliza; deslocamento empurra a água.' },
      { q:'O efeito evolutivo deve-se…', options:['Ao leme','À rotação da hélice','À boca','Ao pontal'], answer:1, why:'É o efeito da rotação da hélice sobre a popa.' },
      { q:'"A ré" significa…', options:['Para a proa','Para a popa / atrás','Para bombordo','A 90°'], answer:1, why:'A ré = para trás, em direção à popa.' },
      { q:'A zona do costado junto à popa é a…', options:['Amura','Alheta','Roda de proa','Borda-falsa'], answer:1, why:'Alheta = junto à popa; amura = junto à proa.' }
    ]
  };

  // Módulos ainda por construir (mapa visível, bloqueados)
  const locked = [
    { id:'m2', n:2, title:'Marinharia', summary:'Nós, amarração, fundear, manobra com vento e corrente, reboque.',
      lessons:['Nós essenciais','Amarração','Fundear','Manobra no porto','Reboque'] },
    { id:'m3', n:3, title:'RIEAM (COLREG)', summary:'Governo e rumos, prioridades, luzes, marcas e sinais sonoros.',
      lessons:['Risco de abalroamento','Roda a roda (R.14)','Rumos cruzados (R.15)','Ultrapassagem (R.13)','Hierarquia (R.18)','Luzes — motor','Luzes — vela/pesca/restritas','Marcas diurnas','Sinais sonoros','Visibilidade reduzida'] },
    { id:'m4', n:4, title:'Balizagem IALA A', summary:'Laterais, cardinais, perigo isolado, águas seguras, especiais e ritmos de luz.',
      lessons:['Marcas laterais','Marcas cardinais','Perigo isolado / águas seguras / especiais','Novas marcas de naufrágio','Ritmos de luz'] },
    { id:'m5', n:5, title:'Carta & Instrumentos', summary:'Mercator, escala, lat/long, instrumentos e símbolos da carta.',
      lessons:['A carta de Mercator','Unidades e a escala de latitudes','Instrumentos de navegação','Símbolos e abreviaturas'] },
    { id:'m6', n:6, title:'Rumos & Direções', summary:'Norte V/M/agulha, declinação, desvio, variação total e conversões. (Prática em carta)',
      lessons:['Os três nortes','Declinação magnética','Desvio da agulha','Variação total e conversões','Marcações','Prática em carta: conversões'] },
    { id:'m7', n:7, title:'Posição & Estima', summary:'Fix por marcações, transporte, estima, triângulo de velocidades. (Prática em carta)',
      lessons:['Ponto por marcações','Transporte de marcação','Estima (D=V×T)','Correntes e vento (triângulo)','Planear a travessia','Prática em carta: travessias'] },
    { id:'m8', n:8, title:'Marés', summary:'PM/BM, ZH, sonda reduzida, duodécimos, tabelas e folga sob a quilha.',
      lessons:['Conceitos de maré','Regra dos duodécimos','Tabelas de maré','Folga sob a quilha','Prática: problemas de maré'] },
    { id:'m9', n:9, title:'Meteorologia', summary:'Pressão e frentes, vento, estado do mar, nevoeiro e previsões.',
      lessons:['Pressão e frentes','Vento e Beaufort','Estado do mar','Nevoeiro','Ler previsões'] },
    { id:'m10', n:10, title:'Comunicações (VHF/GMDSS)', summary:'Canais, procedimento, MAYDAY/PAN-PAN/SÉCURITÉ, DSC e fonético.',
      lessons:['Canais e disciplina','Procedimento de chamada','MAYDAY / PAN-PAN / SÉCURITÉ','DSC, MMSI, EPIRB','Alfabeto fonético'] },
    { id:'m11', n:11, title:'Segurança & Primeiros Socorros', summary:'Salvação, incêndio, homem ao mar, avarias e primeiros socorros.',
      lessons:['Equipamento de salvação','Incêndio a bordo','Homem ao mar','Alagamento / encalhe / avaria','Primeiros socorros'] },
    { id:'m12', n:12, title:'Legislação, Documentos & Ambiente', summary:'Categorias e limites (DL 93/2018), documentos, zonas, entidades e poluição.',
      lessons:['Categorias e limites','Documentos e seguro','Zonas e palamenta','DGRM / AMN / Capitania','Poluição e ambiente'] }
  ].map(m => ({ ...m, status:'locked' }));

  window.COURSE = { modules: [m1, ...locked] };
})();
