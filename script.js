/* ==========================================================================
   A Mesa Como Território - Interações do Ensaio
   1. Cabeçalho sensível à rolagem e seção ativa
   2. Linha do Tempo Interativa com diagramas SVG por era
   3. Laboratório de 2d6 e Modificadores (curva exata de 36 resultados)
   4. Anatomia de Guilda e Bússola de Sinergia
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initHeaderAndNavigation();
  initScrollReveal();
  initTimelineWorkbench();
  initDiceLaboratory();
  initGuildWorkbench();
});

/* --------------------------------------------------------------------------
   1. Cabeçalho e Navegação Ativa
   -------------------------------------------------------------------------- */
function initHeaderAndNavigation() {
  const header = document.getElementById('site-header');
  const navLinks = Array.from(document.querySelectorAll('.site-nav a'));
  const sections = navLinks
    .map((link) => ({
      id: link.getAttribute('href'),
      link,
      el: document.querySelector(link.getAttribute('href'))
    }))
    .filter((item) => item.el);

  function updateHeaderState() {
    const scrollY = window.scrollY;
    header.classList.toggle('is-scrolled', scrollY > 48);

    const threshold = scrollY + window.innerHeight * 0.35;
    let activeId = null;

    if (scrollY >= 120) {
      for (const item of sections) {
        if (item.el.offsetTop <= threshold) {
          activeId = item.id;
        }
      }
    }

    sections.forEach((item) => {
      item.link.classList.toggle('is-active', item.id === activeId);
    });
  }

  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
  window.addEventListener('resize', updateHeaderState, { passive: true });
}

/* --------------------------------------------------------------------------
   Revelação suave de blocos editoriais abaixo da dobra
   -------------------------------------------------------------------------- */
function initScrollReveal() {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) return;

  const targets = document.querySelectorAll('.wide-figure, .workbench, .comparison-grid');
  targets.forEach((el) => el.classList.add('reveal-ready'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   2. Linha do Tempo Interativa da Mesa
   -------------------------------------------------------------------------- */
const TIMELINE_DATA = {
  ur: {
    period: 'Por volta de 3100 a 2600 a.C.',
    title: 'Senet e o Jogo Real de Ur',
    desc: 'Nos vales do Nilo e da Mesopotâmia, tabuleiros embutidos em madeira e lápis-lazúli já combinavam sorte de lançamento com escolhas táticas sobre qual peça avançar, proteger em rosetas seguras ou usar para capturar rivais.',
    breakthrough: 'Casas seguras com bônus de turno extra e disputa direta por espaço em uma pista compartilhada.',
    legacy: 'Estabeleceu a gramática de corrida e captura presente no gamão e em clássicos familiares modernos.',
    svg: `
      <svg viewBox="0 0 320 220" role="presentation">
        <g fill="none" stroke="#0D2019" stroke-width="2">
          <rect x="28" y="42" width="44" height="44" rx="6" fill="#E9F3ED"/>
          <rect x="76" y="42" width="44" height="44" rx="6" fill="#F7FBF8"/>
          <rect x="124" y="42" width="44" height="44" rx="6" fill="#D63A22" fill-opacity="0.16"/>
          <rect x="28" y="90" width="44" height="44" rx="6" fill="#F7FBF8"/>
          <rect x="76" y="90" width="44" height="44" rx="6" fill="#E9F3ED"/>
          <rect x="124" y="90" width="44" height="44" rx="6" fill="#F7FBF8"/>
          <rect x="172" y="90" width="44" height="44" rx="6" fill="#D63A22" fill-opacity="0.22"/>
          <rect x="220" y="90" width="44" height="44" rx="6" fill="#F7FBF8"/>
          <rect x="268" y="90" width="24" height="44" rx="6" fill="#E9F3ED"/>
          <rect x="28" y="138" width="44" height="44" rx="6" fill="#E9F3ED"/>
          <rect x="76" y="138" width="44" height="44" rx="6" fill="#F7FBF8"/>
          <rect x="124" y="138" width="44" height="44" rx="6" fill="#D63A22" fill-opacity="0.16"/>
        </g>
        <circle cx="194" cy="112" r="11" fill="#D63A22"/>
        <circle cx="50" cy="64" r="9" fill="#0E231C"/>
        <circle cx="98" cy="112" r="9" fill="#0E231C"/>
        <path d="M50 64 H146 V112 H242" fill="none" stroke="#D63A22" stroke-width="2.5" stroke-dasharray="5 5"/>
      </svg>
    `
  },
  go: {
    period: 'Século V a.C. ao Século VI d.C.',
    title: 'Go e Chaturanga',
    desc: 'A tradição asiática demonstrou que o tabuleiro não precisava depender de sorte para gerar drama. No Go, pedras idênticas criam fronteiras vivas por pura emergência; no Chaturanga indiano, cada peça assume um papel militar assimétrico.',
    breakthrough: 'Informação completa, peças com funções especializadas e território construído pela posição relativa.',
    legacy: 'Inspirou a escola abstrata, os jogos de controle de área e a leitura profunda de movimentos futuros.',
    svg: `
      <svg viewBox="0 0 320 220" role="presentation">
        <g stroke="#0D2019" stroke-opacity="0.32" stroke-width="1.5">
          <line x1="60" y1="30" x2="60" y2="190"/>
          <line x1="100" y1="30" x2="100" y2="190"/>
          <line x1="140" y1="30" x2="140" y2="190"/>
          <line x1="180" y1="30" x2="180" y2="190"/>
          <line x1="220" y1="30" x2="220" y2="190"/>
          <line x1="260" y1="30" x2="260" y2="190"/>
          <line x1="60" y1="30" x2="260" y2="30"/>
          <line x1="60" y1="70" x2="260" y2="70"/>
          <line x1="60" y1="110" x2="260" y2="110"/>
          <line x1="60" y1="150" x2="260" y2="150"/>
          <line x1="60" y1="190" x2="260" y2="190"/>
        </g>
        <circle cx="100" cy="70" r="13" fill="#0E231C"/>
        <circle cx="140" cy="70" r="13" fill="#0E231C"/>
        <circle cx="140" cy="110" r="13" fill="#0E231C"/>
        <circle cx="180" cy="110" r="13" fill="#D63A22"/>
        <circle cx="180" cy="150" r="13" fill="#D63A22"/>
        <circle cx="220" cy="110" r="13" fill="#D63A22"/>
        <circle cx="100" cy="150" r="13" fill="#FFFFFF" stroke="#0E231C" stroke-width="2"/>
        <circle cx="140" cy="150" r="13" fill="#FFFFFF" stroke="#0E231C" stroke-width="2"/>
      </svg>
    `
  },
  landlord: {
    period: '1904 a 1960',
    title: 'O tabuleiro como crítica e indústria de massa',
    desc: 'Elizabeth Magie usou um circuito fechado de propriedades em 1904 para ilustrar os efeitos econômicos do monopólio. Nas décadas seguintes, a impressão em massa levou caixas coloridas para salas de estar ao redor do mundo.',
    breakthrough: 'Simulação econômica acessível com dinheiro de papel, cartas de evento e contratos negociáveis.',
    legacy: 'Popularizou o ritual da noite de jogos em família, mesmo criando o hábito difícil de superar da eliminação de jogadores.',
    svg: `
      <svg viewBox="0 0 320 220" role="presentation">
        <rect x="64" y="24" width="192" height="172" rx="10" fill="#E9F3ED" stroke="#0D2019" stroke-width="2"/>
        <rect x="104" y="64" width="112" height="92" rx="6" fill="#F7FBF8" stroke="#0D2019" stroke-width="1.5"/>
        <g stroke="#0D2019" stroke-width="1.5">
          <line x1="104" y1="24" x2="104" y2="64"/>
          <line x1="142" y1="24" x2="142" y2="64"/>
          <line x1="180" y1="24" x2="180" y2="64"/>
          <line x1="216" y1="24" x2="216" y2="64"/>
          <line x1="104" y1="156" x2="104" y2="196"/>
          <line x1="142" y1="156" x2="142" y2="196"/>
          <line x1="180" y1="156" x2="180" y2="196"/>
          <line x1="216" y1="156" x2="216" y2="196"/>
        </g>
        <rect x="122" y="92" width="44" height="30" rx="4" fill="#D63A22" transform="rotate(-12 144 107)"/>
        <rect x="158" y="102" width="44" height="30" rx="4" fill="#0E231C" transform="rotate(10 180 117)"/>
      </svg>
    `
  },
  catan: {
    period: '1995 a 2009',
    title: 'A virada de Catan e a escola moderna',
    desc: 'Com hexágonos modulares, comércio aberto e recursos produzidos no turno dos adversários, Klaus Teuber provou que todos podem ficar engajados mesmo fora da própria vez. O hobby ganhou autores assinando a capa como cineastas.',
    breakthrough: 'Tabuleiro variável, economia interativa em 2d6 e zero eliminação até o ponto final da partida.',
    legacy: 'Abriu caminho para Eurogames premiados e transformou jogos de mesa em cultura de design autoral.',
    svg: `
      <svg viewBox="0 0 320 220" role="presentation">
        <g stroke="#0D2019" stroke-width="2">
          <polygon points="160,30 198,52 198,96 160,118 122,96 122,52" fill="#E9F3ED"/>
          <polygon points="122,96 160,118 160,162 122,184 84,162 84,118" fill="#D63A22" fill-opacity="0.18"/>
          <polygon points="198,96 236,118 236,162 198,184 160,162 160,118" fill="#1D7A5F" fill-opacity="0.22"/>
        </g>
        <circle cx="160" cy="74" r="14" fill="#F7FBF8" stroke="#0D2019" stroke-width="1.5"/>
        <circle cx="122" cy="140" r="14" fill="#F7FBF8" stroke="#0D2019" stroke-width="1.5"/>
        <circle cx="198" cy="140" r="14" fill="#F7FBF8" stroke="#0D2019" stroke-width="1.5"/>
        <text x="160" y="79" text-anchor="middle" font-size="14" font-weight="700" fill="#D63A22">6</text>
        <text x="122" y="145" text-anchor="middle" font-size="14" font-weight="700" fill="#0D2019">8</text>
        <text x="198" y="145" text-anchor="middle" font-size="14" font-weight="700" fill="#0D2019">9</text>
      </svg>
    `
  },
  indie: {
    period: '2015 até hoje',
    title: 'A era das guildas indie e direção de arte autoral',
    desc: 'Financiamento coletivo e estúdios independentes aproximaram ilustração de alto impacto e mecânicas enxutas. Jogos como Here to Slay e Root mostram que o público contemporâneo busca identidade visual forte aliada a interação vibrante.',
    breakthrough: 'Múltiplas condições de vitória, cartas de intervenção instantânea e personagens icônicos fáceis de ler à distância.',
    legacy: 'Atraiu uma nova geração que joga tanto pela conversa e pelo humor compartilhado quanto pela estratégia.',
    svg: `
      <svg viewBox="0 0 320 220" role="presentation">
        <g stroke="#0D2019" stroke-width="2">
          <rect x="44" y="48" width="66" height="106" rx="10" fill="#E9F3ED" transform="rotate(-7 77 101)"/>
          <rect x="127" y="36" width="66" height="106" rx="10" fill="#D63A22" fill-opacity="0.18"/>
          <rect x="210" y="48" width="66" height="106" rx="10" fill="#1D7A5F" fill-opacity="0.2" transform="rotate(7 243 101)"/>
        </g>
        <circle cx="160" cy="76" r="16" fill="#D63A22"/>
        <path d="M152 76 L158 82 L170 69" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="116" y="164" width="32" height="32" rx="6" fill="#0E231C"/>
        <rect x="172" y="164" width="32" height="32" rx="6" fill="#0E231C"/>
        <circle cx="132" cy="180" r="3" fill="#FFFFFF"/>
        <circle cx="182" cy="174" r="3" fill="#FFFFFF"/>
        <circle cx="194" cy="186" r="3" fill="#FFFFFF"/>
      </svg>
    `
  }
};

function initTimelineWorkbench() {
  const tabs = Array.from(document.querySelectorAll('#timeline-tabs [role="tab"]'));
  const svgWrap = document.getElementById('timeline-svg-wrap');
  const periodEl = document.getElementById('timeline-period');
  const titleEl = document.getElementById('timeline-title');
  const descEl = document.getElementById('timeline-desc');
  const breakthroughEl = document.getElementById('timeline-breakthrough');
  const legacyEl = document.getElementById('timeline-legacy');

  function selectEra(eraKey) {
    const data = TIMELINE_DATA[eraKey];
    if (!data) return;

    tabs.forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.era === eraKey));
    });

    svgWrap.innerHTML = data.svg;
    periodEl.textContent = data.period;
    titleEl.textContent = data.title;
    descEl.textContent = data.desc;
    breakthroughEl.textContent = data.breakthrough;
    legacyEl.textContent = data.legacy;
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => selectEra(tab.dataset.era));
  });

  selectEra('ur');
}

/* --------------------------------------------------------------------------
   3. Laboratório de 2d6 e Modificadores
   -------------------------------------------------------------------------- */
const DICE_WAYS = {
  2: 1,
  3: 2,
  4: 3,
  5: 4,
  6: 5,
  7: 6,
  8: 5,
  9: 4,
  10: 3,
  11: 2,
  12: 1
};

const PIP_COORDS = {
  1: [[23, 23]],
  2: [[12, 12], [34, 34]],
  3: [[12, 12], [23, 23], [34, 34]],
  4: [[12, 12], [34, 12], [12, 34], [34, 34]],
  5: [[12, 12], [34, 12], [23, 23], [12, 34], [34, 34]],
  6: [[12, 11], [34, 11], [12, 23], [34, 23], [12, 35], [34, 35]]
};

function renderDieSvg(value) {
  const pips = PIP_COORDS[value] || PIP_COORDS[1];
  const circles = pips
    .map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="4.2" fill="#0E231C" />`)
    .join('');
  return `<svg viewBox="0 0 46 46" aria-hidden="true">${circles}</svg>`;
}

function initDiceLaboratory() {
  const targetSlider = document.getElementById('target-slider');
  const modifierSlider = document.getElementById('modifier-slider');
  const targetOutput = document.getElementById('target-output');
  const modifierOutput = document.getElementById('modifier-output');
  const probPercent = document.getElementById('prob-percent');
  const probCombos = document.getElementById('prob-combos');
  const bellChart = document.getElementById('bell-chart');
  const rollBtn = document.getElementById('roll-dice-btn');
  const dieOneEl = document.getElementById('die-one');
  const dieTwoEl = document.getElementById('die-two');
  const diceTotalEl = document.getElementById('dice-total');
  const diceVerdictEl = document.getElementById('dice-verdict');

  let lastRawSum = null;

  // Inicializa os dados em 4 e 3
  dieOneEl.innerHTML = renderDieSvg(4);
  dieTwoEl.innerHTML = renderDieSvg(3);

  // Constroi as 11 colunas (somas de 2 a 12)
  for (let sum = 2; sum <= 12; sum++) {
    const col = document.createElement('div');
    col.className = 'bell-col';
    col.dataset.sum = String(sum);

    const track = document.createElement('div');
    track.className = 'bell-bar-track';

    const bar = document.createElement('div');
    bar.className = 'bell-bar';
    const heightPct = Math.round((DICE_WAYS[sum] / 6) * 100);
    bar.style.height = `${heightPct}%`;

    const label = document.createElement('span');
    label.className = 'bell-sum tabular-num';
    label.textContent = String(sum);

    track.appendChild(bar);
    col.appendChild(track);
    col.appendChild(label);
    bellChart.appendChild(col);
  }

  function formatMod(mod) {
    if (mod > 0) return `+${mod}`;
    return String(mod);
  }

  function updateCurve() {
    const target = Number(targetSlider.value);
    const mod = Number(modifierSlider.value);

    targetOutput.textContent = `${target}+`;
    modifierOutput.textContent = formatMod(mod);

    let winningWays = 0;
    const cols = bellChart.querySelectorAll('.bell-col');

    cols.forEach((col) => {
      const rawSum = Number(col.dataset.sum);
      const bar = col.querySelector('.bell-bar');
      const succeeds = rawSum + mod >= target;

      if (succeeds) {
        winningWays += DICE_WAYS[rawSum];
      }

      col.classList.toggle('is-success', succeeds);
      bar.classList.toggle('is-success', succeeds);
      bar.classList.toggle('is-rolled', lastRawSum === rawSum);
    });

    const pct = ((winningWays / 36) * 100).toFixed(1).replace('.', ',');
    probPercent.textContent = `${pct}%`;
    probCombos.textContent = `${winningWays} de 36`;
  }

  function rollDice() {
    const target = Number(targetSlider.value);
    const mod = Number(modifierSlider.value);

    dieOneEl.classList.add('is-rolling');
    dieTwoEl.classList.add('is-rolling');

    window.setTimeout(() => {
      const d1 = Math.floor(Math.random() * 6) + 1;
      const d2 = Math.floor(Math.random() * 6) + 1;
      const rawSum = d1 + d2;
      const finalTotal = rawSum + mod;

      lastRawSum = rawSum;
      dieOneEl.innerHTML = renderDieSvg(d1);
      dieTwoEl.innerHTML = renderDieSvg(d2);
      dieOneEl.classList.remove('is-rolling');
      dieTwoEl.classList.remove('is-rolling');

      const modText = mod === 0 ? '' : ` (${rawSum} ${mod > 0 ? '+' : '-'} ${Math.abs(mod)})`;
      diceTotalEl.textContent = String(finalTotal);

      if (finalTotal >= target + 3) {
        diceVerdictEl.textContent = `Sucesso folgado com ${finalTotal}${modText} contra alvo ${target}+. Dificilmente uma sabotagem isolada reverte essa jogada.`;
      } else if (finalTotal >= target) {
        diceVerdictEl.textContent = `Sucesso justo com ${finalTotal}${modText} contra alvo ${target}+. A mesa prende a respiração para ver se alguém joga um modificador negativo.`;
      } else if (finalTotal === target - 1) {
        diceVerdictEl.textContent = `Faltou apenas um ponto: ${finalTotal}${modText} contra alvo ${target}+. É exatamente aqui que cartas de bônus brilham na mesa.`;
      } else {
        diceVerdictEl.textContent = `Falha com ${finalTotal}${modText} contra alvo ${target}+. Hora de guardar recursos, reorganizar a mão e preparar o contra-ataque.`;
      }

      updateCurve();
    }, 170);
  }

  targetSlider.addEventListener('input', updateCurve);
  modifierSlider.addEventListener('input', updateCurve);
  rollBtn.addEventListener('click', rollDice);

  updateCurve();
}

/* --------------------------------------------------------------------------
   4. Anatomia da Guilda e Bússola de Sinergia
   -------------------------------------------------------------------------- */
const CLASS_DATA = {
  guardiao: {
    name: 'Guardião',
    archetype: 'O escudo paciente',
    desc: 'Protege o grupo contra destruições inesperadas e adiciona margem de segurança às rolagens decisivas. Em mesas cheias de interferência, é quem impede que três turnos de preparação desapareçam em um segundo.',
    rhythm: 'Estável e defensivo, brilha nos turnos intermediários quando a mesa começa a mirar o líder.',
    player: 'Quem prefere reduzir variância e construir uma posição difícil de derrubar.',
    stats: { controle: 90, caos: 20, economia: 55, diplomacia: 65 }
  },
  mago: {
    name: 'Mago',
    archetype: 'O arquiteto de combinações',
    desc: 'Multiplica o valor de cartas mágicas e reescreve a economia de compras do baralho. Quando consegue encadear dois efeitos no mesmo turno, transforma uma mão modesta em um motor difícil de acompanhar.',
    rhythm: 'Explosivo em turnos-chave, exige paciência para juntar peças antes de revelar o plano.',
    player: 'Amantes de construção de baralho e sinergias ocultas entre cartas.',
    stats: { controle: 75, caos: 60, economia: 92, diplomacia: 35 }
  },
  ladrao: {
    name: 'Ladrão',
    archetype: 'O oportunista sorridente',
    desc: 'Desloca recursos sem pedir licença, puxando cartas da mão adversária ou desviando heróis desprotegidos. Sua simples presença na mesa altera o comportamento defensivo de todos os outros jogadores.',
    rhythm: 'Rápido e reativo, pune quem acumula cartas demais esperando o turno perfeito.',
    player: 'Estrategistas sociais que adoram blefar e virar o jogo no último instante.',
    stats: { controle: 40, caos: 95, economia: 65, diplomacia: 50 }
  },
  bardo: {
    name: 'Bardo',
    archetype: 'O mestre da negociação',
    desc: 'Acelera compras, suaviza rolagens e mantém a mão sempre cheia de opções para responder a desafios. Costuma parecer inofensivo enquanto acumula exatamente o que precisa para fechar a partida.',
    rhythm: 'Fluido e adaptável, funciona como cola diplomática em mesas com quatro ou mais pessoas.',
    player: 'Comunicadores que jogam a conversa da mesa tão bem quanto as cartas na mão.',
    stats: { controle: 55, caos: 45, economia: 82, diplomacia: 95 }
  },
  patrulheiro: {
    name: 'Patrulheiro',
    archetype: 'O caçador de monstros',
    desc: 'Especialista em precisão e alvos difíceis, eleva as chances contra chefes perigosos e pressiona o relógio da partida pela trilha de combate em vez de esperar seis classes.',
    rhythm: 'Direto e agressivo, força adversários a gastar modificadores defensivos cedo demais.',
    player: 'Jogadores objetivos que preferem correr riscos calculados a acumular vantagens lentas.',
    stats: { controle: 65, caos: 70, economia: 45, diplomacia: 40 }
  },
  guerreiro: {
    name: 'Guerreiro',
    archetype: 'A força frontal',
    desc: 'Transforma itens equipados e bônus diretos em presença imponente. Ao vencer duelos de desafio e ameaçar monstros de alto valor, obriga a mesa inteira a negociar em torno do seu ritmo.',
    rhythm: 'Intenso do começo ao fim, abre espaço na marra quando a partida emperra.',
    player: 'Quem busca confronto claro, decisões diretas e presença marcante no centro da mesa.',
    stats: { controle: 60, caos: 80, economia: 40, diplomacia: 45 }
  }
};

function initGuildWorkbench() {
  const tabs = Array.from(document.querySelectorAll('#class-tabs [role="tab"]'));
  const nameEl = document.getElementById('class-name');
  const archetypeEl = document.getElementById('class-archetype');
  const descEl = document.getElementById('class-desc');
  const rhythmEl = document.getElementById('class-rhythm');
  const playerEl = document.getElementById('class-player');

  const switches = Array.from(document.querySelectorAll('#party-switches input[type="checkbox"]'));
  const statusEl = document.getElementById('recruit-status');
  const polygonEl = document.getElementById('synergy-polygon');
  const summaryEl = document.getElementById('synergy-summary');

  const ptControle = document.getElementById('pt-controle');
  const ptCaos = document.getElementById('pt-caos');
  const ptEconomia = document.getElementById('pt-economia');
  const ptDiplomacia = document.getElementById('pt-diplomacia');

  function showClass(key) {
    const info = CLASS_DATA[key];
    if (!info) return;

    tabs.forEach((tab) => {
      tab.setAttribute('aria-selected', String(tab.dataset.class === key));
    });

    nameEl.textContent = info.name;
    archetypeEl.textContent = info.archetype;
    descEl.textContent = info.desc;
    rhythmEl.textContent = info.rhythm;
    playerEl.textContent = info.player;
  }

  function updateSynergy(changedInput) {
    const checked = switches.filter((sw) => sw.checked);

    // Mantem no maximo 3 classes ativas na guilda
    if (checked.length > 3 && changedInput) {
      changedInput.checked = false;
      statusEl.textContent = 'Limite de 3 classes atingido. Desative uma classe antes de recrutar outra.';
      return;
    }

    const active = switches.filter((sw) => sw.checked).map((sw) => sw.value);
    statusEl.textContent = `${active.length} de 3 vagas ocupadas na guilda`;

    if (active.length === 0) {
      const center = '160,140 160,140 160,140 160,140';
      polygonEl.setAttribute('points', center);
      [ptControle, ptCaos, ptEconomia, ptDiplomacia].forEach((pt) => {
        pt.setAttribute('cx', '160');
        pt.setAttribute('cy', '140');
      });
      summaryEl.textContent = 'Ative pelo menos uma classe ao lado para visualizar o equilíbrio tático da sua guilda.';
      return;
    }

    const totals = { controle: 0, caos: 0, economia: 0, diplomacia: 0 };
    active.forEach((key) => {
      const st = CLASS_DATA[key].stats;
      totals.controle += st.controle;
      totals.caos += st.caos;
      totals.economia += st.economia;
      totals.diplomacia += st.diplomacia;
    });

    const avg = {
      controle: totals.controle / active.length,
      caos: totals.caos / active.length,
      economia: totals.economia / active.length,
      diplomacia: totals.diplomacia / active.length
    };

    const maxR = 104;
    const cx = 160;
    const cy = 140;

    const yControle = cy - (avg.controle / 100) * maxR;
    const xCaos = cx + (avg.caos / 100) * maxR;
    const yEconomia = cy + (avg.economia / 100) * maxR;
    const xDiplomacia = cx - (avg.diplomacia / 100) * maxR;

    polygonEl.setAttribute(
      'points',
      `${cx},${yControle.toFixed(1)} ${xCaos.toFixed(1)},${cy} ${cx},${yEconomia.toFixed(1)} ${xDiplomacia.toFixed(1)},${cy}`
    );

    ptControle.setAttribute('cx', String(cx));
    ptControle.setAttribute('cy', yControle.toFixed(1));
    ptCaos.setAttribute('cx', xCaos.toFixed(1));
    ptCaos.setAttribute('cy', String(cy));
    ptEconomia.setAttribute('cx', String(cx));
    ptEconomia.setAttribute('cy', yEconomia.toFixed(1));
    ptDiplomacia.setAttribute('cx', xDiplomacia.toFixed(1));
    ptDiplomacia.setAttribute('cy', String(cy));

    const pairs = [
      ['controle de mesa', avg.controle],
      ['pressão caótica', avg.caos],
      ['motor de cartas', avg.economia],
      ['jogo diplomático', avg.diplomacia]
    ].sort((a, b) => b[1] - a[1]);

    const names = active.map((key) => CLASS_DATA[key].name).join(', ');
    summaryEl.textContent = `Com ${names}, sua equipe prioriza ${pairs[0][0]} e ${pairs[1][0]}, deixando ${pairs[3][0]} como ponto vulnerável caso a mesa forme aliança contra você.`;
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => showClass(tab.dataset.class));
  });

  switches.forEach((sw) => {
    sw.addEventListener('change', (ev) => {
      showClass(sw.value);
      updateSynergy(ev.target);
    });
  });

  showClass('guardiao');
  updateSynergy(null);
}
