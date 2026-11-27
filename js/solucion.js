document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const C = {
    navy: '#14263C',
    navySoft: '#E9EEF4',
    gold: '#9A7424',
    goldSoft: '#F7F1E1',
    green: '#1B6B43',
    greenSoft: '#E8F5EE',
    muted: '#4A5568',
    white: '#FFFFFF',
    paper: '#F7F6F2',
    border: '#B8C2CC',
  };

  function initSvg(containerId, viewBox = '0 0 560 220') {
    const svg = d3
      .select(`#${containerId}`)
      .append('svg')
      .attr('viewBox', viewBox)
      .attr('preserveAspectRatio', 'xMidYMid meet');

    const defs = svg.append('defs');

    const hatchNavy = defs
      .append('pattern')
      .attr('id', `hatch-navy-${containerId}`)
      .attr('width', 7)
      .attr('height', 7)
      .attr('patternTransform', 'rotate(45)')
      .attr('patternUnits', 'userSpaceOnUse');
    hatchNavy
      .append('line')
      .attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', 7)
      .attr('stroke', C.navy)
      .attr('stroke-opacity', 0.14)
      .attr('stroke-width', 1.4);

    const hatchGreen = defs
      .append('pattern')
      .attr('id', `hatch-green-${containerId}`)
      .attr('width', 7)
      .attr('height', 7)
      .attr('patternTransform', 'rotate(-45)')
      .attr('patternUnits', 'userSpaceOnUse');
    hatchGreen
      .append('line')
      .attr('x1', 0).attr('y1', 0).attr('x2', 0).attr('y2', 7)
      .attr('stroke', C.green)
      .attr('stroke-opacity', 0.18)
      .attr('stroke-width', 1.5);

    [
      ['arr-navy', C.navy],
      ['arr-green', C.green],
      ['arr-gold', C.gold],
    ].forEach(([id, fill]) => {
      defs
        .append('marker')
        .attr('id', `${id}-${containerId}`)
        .attr('viewBox', '0 0 10 10')
        .attr('refX', 8)
        .attr('refY', 5)
        .attr('markerWidth', 6)
        .attr('markerHeight', 6)
        .attr('orient', 'auto-start-reverse')
        .append('path')
        .attr('d', 'M 0 1 L 10 5 L 0 9 z')
        .attr('fill', fill);
    });

    return svg;
  }

  // =========================================================================
  // ILUSTRACIÓN 1: GENERACIÓN AUTOMÁTICA CON IA (Datos -> Motor IA -> Documento + Análisis)
  // =========================================================================
  {
    const id = 'sol-ia';
    const svg = initSvg(id);

    // Entradas estructuradas (izquierda)
    const inputs = ['TIPO DE ACTO', 'DATOS DEL CASO', 'PLANTILLA BASE'];
    inputs.forEach((txt, i) => {
      const y = 38 + i * 50;
      const g = svg.append('g');
      g.append('rect')
        .attr('x', 22).attr('y', y).attr('width', 136).attr('height', 36).attr('rx', 3)
        .attr('fill', C.white).attr('stroke', C.navy).attr('stroke-width', 1.5);
      g.append('rect')
        .attr('x', 22).attr('y', y).attr('width', 6).attr('height', 36).attr('fill', C.gold);
      g.append('text')
        .attr('x', 38).attr('y', y + 22)
        .attr('fill', C.navy).attr('font-family', 'IBM Plex Mono').attr('font-size', 9.5).attr('font-weight', 700)
        .text(txt);

      svg.append('path')
        .attr('d', `M 162 ${y + 18} L 208 106`)
        .attr('fill', 'none').attr('stroke', C.navy).attr('stroke-width', 1.5)
        .attr('marker-end', `url(#arr-navy-${id})`);
    });

    // Motor Central IA Jurídica
    const ai = svg.append('g');
    ai.append('rect')
      .attr('x', 214).attr('y', 42).attr('width', 142).attr('height', 128).attr('rx', 6)
      .attr('fill', `url(#hatch-green-${id})`).attr('stroke', C.green).attr('stroke-width', 2);
    ai.append('rect')
      .attr('x', 214).attr('y', 42).attr('width', 142).attr('height', 26).attr('fill', C.navy);
    ai.append('text')
      .attr('x', 285).attr('y', 59).attr('text-anchor', 'middle')
      .attr('fill', C.white).attr('font-family', 'IBM Plex Mono').attr('font-size', 10).attr('font-weight', 700)
      .text('APP · MOTOR IA');

    // Red neuronal / nodos esquemáticos internos
    const nodes = [
      [246, 94], [246, 134],
      [285, 86], [285, 114], [285, 142],
      [324, 114],
    ];
    const links = [[0,2],[0,3],[1,3],[1,4],[2,5],[3,5],[4,5]];
    links.forEach(([a, b]) => {
      ai.append('line')
        .attr('x1', nodes[a][0]).attr('y1', nodes[a][1])
        .attr('x2', nodes[b][0]).attr('y2', nodes[b][1])
        .attr('stroke', C.green).attr('stroke-width', 1.5);
    });
    nodes.forEach(([nx, ny]) => {
      ai.append('circle').attr('cx', nx).attr('cy', ny).attr('r', 5.5)
        .attr('fill', C.white).attr('stroke', C.navy).attr('stroke-width', 1.6);
    });
    ai.append('text')
      .attr('x', 285).attr('y', 162).attr('text-anchor', 'middle')
      .attr('fill', C.green).attr('font-family', 'IBM Plex Mono').attr('font-size', 9.5).attr('font-weight', 700)
      .text('REDACCIÓN AUTOMÁTICA');

    // Flecha salida hacia Documento Listo + Tiempo Jurídico
    svg.append('path')
      .attr('d', 'M 360 106 L 404 106')
      .attr('stroke', C.green).attr('stroke-width', 2.2)
      .attr('marker-end', `url(#arr-green-${id})`);

    const out = svg.append('g');
    out.append('rect')
      .attr('x', 410).attr('y', 32).attr('width', 128).attr('height', 148).attr('rx', 4)
      .attr('fill', C.white).attr('stroke', C.green).attr('stroke-width', 1.8);
    out.append('rect')
      .attr('x', 410).attr('y', 32).attr('width', 128).attr('height', 24).attr('fill', C.green);
    out.append('text')
      .attr('x', 474).attr('y', 48).attr('text-anchor', 'middle')
      .attr('fill', C.white).attr('font-family', 'IBM Plex Mono').attr('font-size', 9.5).attr('font-weight', 700)
      .text('BORRADOR LISTO');

    // Reloj positivo + Análisis jurídico
    out.append('circle').attr('cx', 474).attr('cy', 88).attr('r', 21)
      .attr('fill', C.greenSoft).attr('stroke', C.green).attr('stroke-width', 1.8);
    out.append('path')
      .attr('d', 'M 465 88 L 472 95 L 485 80')
      .attr('fill', 'none').attr('stroke', C.green).attr('stroke-width', 2.4);

    out.append('text')
      .attr('x', 474).attr('y', 128).attr('text-anchor', 'middle')
      .attr('fill', C.green).attr('font-family', 'IBM Plex Mono').attr('font-size', 10.5).attr('font-weight', 700)
      .text('+ TIEMPO');
    out.append('text')
      .attr('x', 474).attr('y', 145).attr('text-anchor', 'middle')
      .attr('fill', C.navy).attr('font-size', 10.5).attr('font-weight', 700)
      .text('Análisis Jurídico');
    out.append('text')
      .attr('x', 474).attr('y', 160).attr('text-anchor', 'middle')
      .attr('fill', C.muted).attr('font-size', 9.5)
      .text('de fondo prioritario');
  }

  // =========================================================================
  // ILUSTRACIÓN 2: VALIDACIÓN INTELIGENTE DE DATOS (Cero errores / Cero reprocesos)
  // =========================================================================
  {
    const id = 'sol-validacion';
    const svg = initSvg(id);

    const doc = svg.append('g');
    doc.append('rect')
      .attr('x', 26).attr('y', 22).attr('width', 262).attr('height', 176).attr('rx', 4)
      .attr('fill', C.white).attr('stroke', C.navy).attr('stroke-width', 1.8);
    doc.append('rect')
      .attr('x', 26).attr('y', 22).attr('width', 262).attr('height', 24).attr('fill', C.navy);
    doc.append('text')
      .attr('x', 38).attr('y', 38).attr('fill', C.white)
      .attr('font-family', 'IBM Plex Mono').attr('font-size', 10).attr('font-weight', 700)
      .text('AUTOCOMPLETADO Y CRUCE IA');

    const fields = [
      ['RADICADO:', '2026-00419-01'],
      ['CÉDULA:', 'C.C. 79.482.104'],
      ['PARTES:', 'Verificadas en base'],
      ['FECHA:', '26 / 11 / 2026'],
    ];

    fields.forEach(([k, v], i) => {
      const fy = 60 + i * 32;
      doc.append('text')
        .attr('x', 38).attr('y', fy + 14).attr('fill', C.navy)
        .attr('font-family', 'IBM Plex Mono').attr('font-size', 9.5).attr('font-weight', 700)
        .text(k);

      doc.append('rect')
        .attr('x', 110).attr('y', fy).attr('width', 140).attr('height', 22).attr('rx', 2)
        .attr('fill', C.greenSoft).attr('stroke', C.green).attr('stroke-width', 1.2);

      doc.append('text')
        .attr('x', 118).attr('y', fy + 14.5).attr('fill', C.navy)
        .attr('font-family', 'IBM Plex Mono').attr('font-size', 9.5).attr('font-weight', 600)
        .text(v);

      doc.append('circle').attr('cx', 266).attr('cy', fy + 11).attr('r', 8).attr('fill', C.green);
      doc.append('text')
        .attr('x', 266).attr('y', fy + 14.5).attr('text-anchor', 'middle')
        .attr('fill', C.white).attr('font-family', 'IBM Plex Mono').attr('font-size', 10).attr('font-weight', 700)
        .text('✓');
    });

    svg.append('path')
      .attr('d', 'M 294 110 L 340 110')
      .attr('stroke', C.green).attr('stroke-width', 2)
      .attr('marker-end', `url(#arr-green-${id})`);

    const res = svg.append('g');
    res.append('rect')
      .attr('x', 346).attr('y', 44).attr('width', 186).attr('height', 58).attr('rx', 4)
      .attr('fill', `url(#hatch-green-${id})`).attr('stroke', C.green).attr('stroke-width', 1.8);
    res.append('text')
      .attr('x', 439).attr('y', 69).attr('text-anchor', 'middle')
      .attr('fill', C.green).attr('font-family', 'IBM Plex Mono').attr('font-size', 11.5).attr('font-weight', 700)
      .text('0 REPROCESOS');
    res.append('text')
      .attr('x', 439).attr('y', 87).attr('text-anchor', 'middle')
      .attr('fill', C.navy).attr('font-size', 10).attr('font-weight', 600)
      .text('Datos íntegros y validados');

    svg.append('path')
      .attr('d', 'M 439 106 L 439 132')
      .attr('stroke', C.navy).attr('stroke-width', 2)
      .attr('marker-end', `url(#arr-navy-${id})`);

    res.append('rect')
      .attr('x', 346).attr('y', 138).attr('width', 186).attr('height', 48).attr('rx', 4)
      .attr('fill', C.navy).attr('stroke', C.gold).attr('stroke-width', 1.5);
    res.append('text')
      .attr('x', 439).attr('y', 159).attr('text-anchor', 'middle')
      .attr('fill', C.white).attr('font-family', 'IBM Plex Mono').attr('font-size', 10.5).attr('font-weight', 700)
      .text('SEGURIDAD JURÍDICA');
    res.append('text')
      .attr('x', 439).attr('y', 175).attr('text-anchor', 'middle')
      .attr('fill', '#E5D7B3').attr('font-size', 9.5)
      .text('Sin errores de transcripción');
  }

  // =========================================================================
  // ILUSTRACIÓN 3: ESTANDARIZACIÓN CENTRALIZADA (Fuente Única -> Uniformidad -> Rama Judicial)
  // =========================================================================
  {
    const id = 'sol-repositorio';
    const svg = initSvg(id);

    // Repositorio Central Único (izquierda)
    const repo = svg.append('g');
    repo.append('rect')
      .attr('x', 24).attr('y', 52).attr('width', 128).attr('height', 116).attr('rx', 5)
      .attr('fill', `url(#hatch-navy-${id})`).attr('stroke', C.navy).attr('stroke-width', 2);
    repo.append('circle')
      .attr('cx', 88).attr('cy', 92).attr('r', 21)
      .attr('fill', C.green).attr('stroke', C.white).attr('stroke-width', 1.5);
    repo.append('path')
      .attr('d', 'M 79 92 L 86 99 L 98 85')
      .attr('fill', 'none').attr('stroke', C.white).attr('stroke-width', 2.4);
    repo.append('text')
      .attr('x', 88).attr('y', 132).attr('text-anchor', 'middle')
      .attr('fill', C.navy).attr('font-family', 'IBM Plex Mono').attr('font-size', 9.5).attr('font-weight', 700)
      .text('FUENTE ÚNICA');
    repo.append('text')
      .attr('x', 88).attr('y', 148).attr('text-anchor', 'middle')
      .attr('fill', C.green).attr('font-size', 9.5).attr('font-weight', 700)
      .text('Plantillas Oficiales');

    // 3 Documentos sincronizados e idénticos en estructura
    const docs = [
      { y: 26, title: 'Autos & Providencias', tag: 'Estándar = vOficial' },
      { y: 86, title: 'Oficios & Actas', tag: 'Estándar = vOficial' },
      { y: 146, title: 'Notificaciones', tag: 'Estándar = vOficial' },
    ];

    docs.forEach((d) => {
      svg.append('path')
        .attr('d', `M 156 110 L 188 110 L 188 ${d.y + 24} L 216 ${d.y + 24}`)
        .attr('fill', 'none').attr('stroke', C.green).attr('stroke-width', 1.8)
        .attr('marker-end', `url(#arr-green-${id})`);

      const dg = svg.append('g');
      dg.append('rect')
        .attr('x', 222).attr('y', d.y).attr('width', 166).attr('height', 48).attr('rx', 3)
        .attr('fill', C.white).attr('stroke', C.green).attr('stroke-width', 1.6);
      dg.append('rect')
        .attr('x', 222).attr('y', d.y).attr('width', 6).attr('height', 48).attr('fill', C.green);
      dg.append('text')
        .attr('x', 236).attr('y', d.y + 19).attr('fill', C.navy)
        .attr('font-size', 10.5).attr('font-weight', 700)
        .text(d.title);
      dg.append('text')
        .attr('x', 236).attr('y', d.y + 36).attr('fill', C.green)
        .attr('font-family', 'IBM Plex Mono').attr('font-size', 9.5).attr('font-weight', 600)
        .text(`✓ ${d.tag}`);

      svg.append('path')
        .attr('d', `M 392 ${d.y + 24} L 424 110`)
        .attr('fill', 'none').attr('stroke', C.navy).attr('stroke-width', 1.5);
    });

    // Sello Rama Judicial Cumplido (derecha)
    const seal = svg.append('g');
    seal.append('rect')
      .attr('x', 428).attr('y', 52).attr('width', 112).attr('height', 116).attr('rx', 4)
      .attr('fill', C.navy).attr('stroke', C.gold).attr('stroke-width', 2);
    seal.append('circle')
      .attr('cx', 484).attr('cy', 88).attr('r', 19)
      .attr('fill', C.goldSoft).attr('stroke', C.gold).attr('stroke-width', 2);
    seal.append('text')
      .attr('x', 484).attr('y', 94).attr('text-anchor', 'middle')
      .attr('fill', C.green).attr('font-family', 'IBM Plex Mono').attr('font-size', 17).attr('font-weight', 700)
      .text('=');
    seal.append('text')
      .attr('x', 484).attr('y', 128).attr('text-anchor', 'middle')
      .attr('fill', C.goldSoft).attr('font-family', 'IBM Plex Mono').attr('font-size', 9).attr('font-weight', 700)
      .text('LINEAMIENTOS');
    seal.append('text')
      .attr('x', 484).attr('y', 143).attr('text-anchor', 'middle')
      .attr('fill', C.white).attr('font-size', 10).attr('font-weight', 700)
      .text('Rama Judicial');
    seal.append('text')
      .attr('x', 484).attr('y', 157).attr('text-anchor', 'middle')
      .attr('fill', '#A7F3D0').attr('font-size', 9).attr('font-weight', 600)
      .text('100% Conforme');
  }

  // =========================================================================
  // ILUSTRACIÓN 4: REVISIÓN RÁPIDA, IMPRESIÓN Y ENTREGA AL CIUDADANO
  // =========================================================================
  {
    const id = 'sol-entrega';
    const svg = initSvg(id);

    // Flujo lineal de 3 pasos rápidos arriba
    const steps = [
      { x: 22, num: '01', title: 'REVISIÓN', sub: 'Validación rápida', color: C.navy },
      { x: 182, num: '02', title: 'IMPRESIÓN', sub: 'Formato listo', color: C.gold },
      { x: 342, num: '03', title: 'ENTREGA', sub: 'Respuesta ágil', color: C.green },
    ];

    steps.forEach((s, i) => {
      const g = svg.append('g');
      g.append('rect')
        .attr('x', s.x).attr('y', 24).attr('width', 136).attr('height', 66).attr('rx', 4)
        .attr('fill', C.white).attr('stroke', s.color).attr('stroke-width', 1.8);
      g.append('rect')
        .attr('x', s.x).attr('y', 24).attr('width', 136).attr('height', 20).attr('fill', s.color);
      g.append('text')
        .attr('x', s.x + 10).attr('y', 38).attr('fill', C.white)
        .attr('font-family', 'IBM Plex Mono').attr('font-size', 9.5).attr('font-weight', 700)
        .text(`${s.num} · ${s.title}`);
      g.append('text')
        .attr('x', s.x + 68).attr('y', 65).attr('text-anchor', 'middle')
        .attr('fill', C.navy).attr('font-size', 11).attr('font-weight', 700)
        .text(s.sub);

      if (i < 2) {
        svg.append('path')
          .attr('d', `M ${s.x + 140} 57 L ${s.x + 156} 57`)
          .attr('stroke', C.green).attr('stroke-width', 2.2)
          .attr('marker-end', `url(#arr-green-${id})`);
      }
    });

    // Conector hacia los 4 procesos sensibles atendidos con celeridad (abajo)
    svg.append('path')
      .attr('d', 'M 280 94 L 280 120')
      .attr('stroke', C.green).attr('stroke-width', 2)
      .attr('marker-end', `url(#arr-green-${id})`);

    // Contenedor Procesos Sensibles Atendidos
    const box = svg.append('g');
    box.append('rect')
      .attr('x', 22).attr('y', 126).attr('width', 516).attr('height', 72).attr('rx', 4)
      .attr('fill', C.greenSoft).attr('stroke', C.green).attr('stroke-width', 1.6);
    box.append('text')
      .attr('x', 280).attr('y', 143).attr('text-anchor', 'middle')
      .attr('fill', C.green).attr('font-family', 'IBM Plex Mono').attr('font-size', 9.5).attr('font-weight', 700)
      .text('ATENCIÓN OPORTUNA AL CIUDADANO EN PROCESOS SENSIBLES');

    const procs = ['Cuotas Alimentarias', 'Custodias', 'Divorcios', 'Medidas Protección'];
    procs.forEach((p, i) => {
      const px = 34 + i * 124;
      box.append('rect')
        .attr('x', px).attr('y', 152).attr('width', 116).attr('height', 34).attr('rx', 3)
        .attr('fill', C.white).attr('stroke', C.navy).attr('stroke-width', 1.3);
      box.append('circle').attr('cx', px + 14).attr('cy', 169).attr('r', 6).attr('fill', C.green);
      box.append('text')
        .attr('x', px + 14).attr('y', 172.5).attr('text-anchor', 'middle')
        .attr('fill', C.white).attr('font-family', 'IBM Plex Mono').attr('font-size', 8.5).attr('font-weight', 700)
        .text('✓');
      box.append('text')
        .attr('x', px + 26).attr('y', 172.5)
        .attr('fill', C.navy).attr('font-size', 9.5).attr('font-weight', 700)
        .text(p);
    });
  }
});
