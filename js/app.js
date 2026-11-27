document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) {
    window.lucide.createIcons();
  }

  const C = {
    navy: '#14263C',
    navySoft: '#E9EEF4',
    gold: '#9A7424',
    goldSoft: '#F7F1E1',
    red: '#A32626',
    redSoft: '#FBEAEA',
    muted: '#4A5568',
    white: '#FFFFFF',
    paper: '#F7F6F2',
    border: '#B8C2CC',
  };

  // Helper para crear SVG con D3.js y patrón de rayado diagonal técnico
  function initSvg(containerId, viewBox = '0 0 560 220') {
    const svg = d3
      .select(`#${containerId}`)
      .append('svg')
      .attr('viewBox', viewBox)
      .attr('preserveAspectRatio', 'xMidYMid meet');

    const defs = svg.append('defs');

    // Patrón de rayado diagonal azul judicial
    const hatchNavy = defs
      .append('pattern')
      .attr('id', `hatch-navy-${containerId}`)
      .attr('width', 7)
      .attr('height', 7)
      .attr('patternTransform', 'rotate(45)')
      .attr('patternUnits', 'userSpaceOnUse');
    hatchNavy
      .append('line')
      .attr('x1', 0)
      .attr('y1', 0)
      .attr('x2', 0)
      .attr('y2', 7)
      .attr('stroke', C.navy)
      .attr('stroke-opacity', 0.16)
      .attr('stroke-width', 1.4);

    // Patrón de rayado diagonal rojo alerta
    const hatchRed = defs
      .append('pattern')
      .attr('id', `hatch-red-${containerId}`)
      .attr('width', 7)
      .attr('height', 7)
      .attr('patternTransform', 'rotate(-45)')
      .attr('patternUnits', 'userSpaceOnUse');
    hatchRed
      .append('line')
      .attr('x1', 0)
      .attr('y1', 0)
      .attr('x2', 0)
      .attr('y2', 7)
      .attr('stroke', C.red)
      .attr('stroke-opacity', 0.22)
      .attr('stroke-width', 1.5);

    // Marcadores de flecha
    [
      ['arr-navy', C.navy],
      ['arr-red', C.red],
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
  // ILUSTRACIÓN 1: ALTA CARGA OPERATIVA (Documentos -> Copy/Paste -> Pérdida de tiempo jurídico)
  // =========================================================================
  {
    const id = 'illus-carga';
    const svg = initSvg(id);

    // Pila de 5 documentos procesales (izquierda)
    const docs = ['AUTOS', 'OFICIOS', 'ACTAS', 'NOTIF.', 'PROVID.'];
    docs.forEach((label, i) => {
      const x = 22 + i * 16;
      const y = 26 + i * 24;
      const g = svg.append('g');
      g.append('rect')
        .attr('x', x)
        .attr('y', y)
        .attr('width', 88)
        .attr('height', 54)
        .attr('rx', 3)
        .attr('fill', C.white)
        .attr('stroke', C.navy)
        .attr('stroke-width', 1.5);
      g.append('rect')
        .attr('x', x)
        .attr('y', y)
        .attr('width', 88)
        .attr('height', 15)
        .attr('fill', C.navy);
      g.append('text')
        .attr('x', x + 8)
        .attr('y', y + 11)
        .attr('fill', C.white)
        .attr('font-family', 'IBM Plex Mono')
        .attr('font-size', 9.5)
        .attr('font-weight', 700)
        .text(label);
      // Líneas simuladas de texto legal
      [25, 34, 43].forEach((ly, li) => {
        g.append('line')
          .attr('x1', x + 8)
          .attr('y1', y + ly)
          .attr('x2', x + (li === 2 ? 52 : 76))
          .attr('y2', y + ly)
          .attr('stroke', C.border)
          .attr('stroke-width', 2);
      });
    });

    // Flechas hacia el Procesador de Texto Manual (centro)
    svg
      .append('path')
      .attr('d', 'M 185 110 L 224 110')
      .attr('stroke', C.navy)
      .attr('stroke-width', 2)
      .attr('marker-end', `url(#arr-navy-${id})`);

    // Ventana Procesador de Texto (centro)
    const proc = svg.append('g');
    proc
      .append('rect')
      .attr('x', 230)
      .attr('y', 36)
      .attr('width', 138)
      .attr('height', 142)
      .attr('rx', 4)
      .attr('fill', `url(#hatch-navy-${id})`)
      .attr('stroke', C.navy)
      .attr('stroke-width', 1.8);
    proc
      .append('rect')
      .attr('x', 230)
      .attr('y', 36)
      .attr('width', 138)
      .attr('height', 24)
      .attr('fill', C.navy);
    proc
      .append('text')
      .attr('x', 299)
      .attr('y', 52)
      .attr('text-anchor', 'middle')
      .attr('fill', C.white)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 10)
      .attr('font-weight', 700)
      .text('EDICIÓN MANUAL');

    // Bloques CTRL+C / CTRL+V / FORMATO
    [
      ['CTRL + C / V', 74, C.redSoft, C.red],
      ['AJUSTAR FORMATO', 106, C.redSoft, C.red],
      ['REVISIÓN VISUAL', 138, C.goldSoft, C.gold],
    ].forEach(([txt, by, fill, stroke]) => {
      proc
        .append('rect')
        .attr('x', 244)
        .attr('y', by)
        .attr('width', 110)
        .attr('height', 24)
        .attr('rx', 3)
        .attr('fill', fill)
        .attr('stroke', stroke)
        .attr('stroke-width', 1.3);
      proc
        .append('text')
        .attr('x', 299)
        .attr('y', by + 16)
        .attr('text-anchor', 'middle')
        .attr('fill', stroke)
        .attr('font-family', 'IBM Plex Mono')
        .attr('font-size', 9.5)
        .attr('font-weight', 700)
        .text(txt);
    });

    // Flecha de desgaste hacia Balanza / Análisis Jurídico (derecha)
    svg
      .append('path')
      .attr('d', 'M 372 108 L 414 108')
      .attr('stroke', C.red)
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4 3')
      .attr('marker-end', `url(#arr-red-${id})`);

    // Reloj de arena + Balanza disminuida (derecha)
    const rightG = svg.append('g');
    rightG
      .append('rect')
      .attr('x', 420)
      .attr('y', 34)
      .attr('width', 120)
      .attr('height', 146)
      .attr('rx', 4)
      .attr('fill', C.white)
      .attr('stroke', C.red)
      .attr('stroke-width', 1.6);

    // Reloj circular
    rightG
      .append('circle')
      .attr('cx', 480)
      .attr('cy', 76)
      .attr('r', 26)
      .attr('fill', C.redSoft)
      .attr('stroke', C.red)
      .attr('stroke-width', 2);
    // Sector perdido
    rightG
      .append('path')
      .attr('d', 'M 480 76 L 480 50 A 26 26 0 1 1 456 86 Z')
      .attr('fill', `url(#hatch-red-${id})`)
      .attr('stroke', C.red)
      .attr('stroke-width', 1.2);
    rightG
      .append('line')
      .attr('x1', 480)
      .attr('y1', 76)
      .attr('x2', 480)
      .attr('y2', 58)
      .attr('stroke', C.navy)
      .attr('stroke-width', 2);
    rightG
      .append('line')
      .attr('x1', 480)
      .attr('y1', 76)
      .attr('x2', 494)
      .attr('y2', 82)
      .attr('stroke', C.navy)
      .attr('stroke-width', 2);

    rightG
      .append('text')
      .attr('x', 480)
      .attr('y', 124)
      .attr('text-anchor', 'middle')
      .attr('fill', C.red)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 11)
      .attr('font-weight', 700)
      .text('− TIEMPO');
    rightG
      .append('text')
      .attr('x', 480)
      .attr('y', 141)
      .attr('text-anchor', 'middle')
      .attr('fill', C.navy)
      .attr('font-family', 'IBM Plex Sans')
      .attr('font-size', 10.5)
      .attr('font-weight', 700)
      .text('Análisis Jurídico');
    rightG
      .append('text')
      .attr('x', 480)
      .attr('y', 156)
      .attr('text-anchor', 'middle')
      .attr('fill', C.muted)
      .attr('font-size', 9.5)
      .text('de fondo desplazado');
  }

  // =========================================================================
  // ILUSTRACIÓN 2: ALTO RIESGO DE ERRORES HUMANOS (Datos críticos -> X -> Reproceso)
  // =========================================================================
  {
    const id = 'illus-errores';
    const svg = initSvg(id);

    // Documento con campos críticos transcritos manualmente
    const doc = svg.append('g');
    doc
      .append('rect')
      .attr('x', 28)
      .attr('y', 22)
      .attr('width', 250)
      .attr('height', 176)
      .attr('rx', 4)
      .attr('fill', C.white)
      .attr('stroke', C.navy)
      .attr('stroke-width', 1.8);
    doc
      .append('rect')
      .attr('x', 28)
      .attr('y', 22)
      .attr('width', 250)
      .attr('height', 24)
      .attr('fill', C.navy);
    doc
      .append('text')
      .attr('x', 40)
      .attr('y', 38)
      .attr('fill', C.white)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 10)
      .attr('font-weight', 700)
      .text('TRANSCRIPCIÓN MANUAL DE DATOS');

    const fields = [
      ['RADICADO:', '2026-00419-0?', true],
      ['CÉDULA:', 'C.C. 79.482.1X', true],
      ['PARTES:', 'Nombre incompleto', false],
      ['FECHA:', '28 / 13 / 2026', true],
    ];

    fields.forEach(([k, v, err], i) => {
      const fy = 60 + i * 32;
      doc
        .append('text')
        .attr('x', 40)
        .attr('y', fy + 14)
        .attr('fill', C.navy)
        .attr('font-family', 'IBM Plex Mono')
        .attr('font-size', 9.5)
        .attr('font-weight', 700)
        .text(k);

      doc
        .append('rect')
        .attr('x', 112)
        .attr('y', fy)
        .attr('width', 128)
        .attr('height', 22)
        .attr('rx', 2)
        .attr('fill', err ? C.redSoft : C.goldSoft)
        .attr('stroke', err ? C.red : C.gold)
        .attr('stroke-width', 1.2);

      doc
        .append('text')
        .attr('x', 120)
        .attr('y', fy + 14.5)
        .attr('fill', err ? C.red : C.navy)
        .attr('font-family', 'IBM Plex Mono')
        .attr('font-size', 9.5)
        .attr('font-weight', 600)
        .text(v);

      // Círculo X rojo
      doc
        .append('circle')
        .attr('cx', 256)
        .attr('cy', fy + 11)
        .attr('r', 8)
        .attr('fill', err ? C.red : C.gold);
      doc
        .append('text')
        .attr('x', 256)
        .attr('y', fy + 14.5)
        .attr('text-anchor', 'middle')
        .attr('fill', C.white)
        .attr('font-family', 'IBM Plex Mono')
        .attr('font-size', 10)
        .attr('font-weight', 700)
        .text('✕');
    });

    // Bucle de reproceso y corrección (derecha)
    svg
      .append('path')
      .attr('d', 'M 284 95 L 336 95')
      .attr('stroke', C.red)
      .attr('stroke-width', 2)
      .attr('marker-end', `url(#arr-red-${id})`);

    // Nodo Reproceso
    const rep = svg.append('g');
    rep
      .append('rect')
      .attr('x', 342)
      .attr('y', 52)
      .attr('width', 186)
      .attr('height', 54)
      .attr('rx', 4)
      .attr('fill', `url(#hatch-red-${id})`)
      .attr('stroke', C.red)
      .attr('stroke-width', 1.8);
    rep
      .append('text')
      .attr('x', 435)
      .attr('y', 75)
      .attr('text-anchor', 'middle')
      .attr('fill', C.red)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 11.5)
      .attr('font-weight', 700)
      .text('REPROCESO');
    rep
      .append('text')
      .attr('x', 435)
      .attr('y', 93)
      .attr('text-anchor', 'middle')
      .attr('fill', C.navy)
      .attr('font-size', 10)
      .attr('font-weight', 600)
      .text('Corrección & Devolución');

    // Flecha de retorno en bucle hacia retraso
    svg
      .append('path')
      .attr('d', 'M 435 110 L 435 138')
      .attr('stroke', C.red)
      .attr('stroke-width', 2)
      .attr('marker-end', `url(#arr-red-${id})`);

    // Caja Retraso en el Trámite
    rep
      .append('rect')
      .attr('x', 342)
      .attr('y', 144)
      .attr('width', 186)
      .attr('height', 46)
      .attr('rx', 4)
      .attr('fill', C.navy)
      .attr('stroke', C.gold)
      .attr('stroke-width', 1.5);
    rep
      .append('text')
      .attr('x', 435)
      .attr('y', 165)
      .attr('text-anchor', 'middle')
      .attr('fill', C.white)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 10.5)
      .attr('font-weight', 700)
      .text('RETRASO EN TRÁMITE');
    rep
      .append('text')
      .attr('x', 435)
      .attr('y', 180)
      .attr('text-anchor', 'middle')
      .attr('fill', '#E5D7B3')
      .attr('font-size', 9.5)
      .text('Riesgo de nulidad / aclaración');

    // Flecha curva de retorno al documento
    svg
      .append('path')
      .attr('d', 'M 340 167 L 308 167 L 308 125 L 284 125')
      .attr('fill', 'none')
      .attr('stroke', C.navy)
      .attr('stroke-width', 1.6)
      .attr('stroke-dasharray', '4 3')
      .attr('marker-end', `url(#arr-navy-${id})`);
  }

  // =========================================================================
  // ILUSTRACIÓN 3: FALTA DE ESTANDARIZACIÓN (Sin fuente única -> v1 ≠ v2 ≠ v3)
  // =========================================================================
  {
    const id = 'illus-estandar';
    const svg = initSvg(id);

    // Nodo Fuente Única Inexistente (izquierda)
    const src = svg.append('g');
    src
      .append('rect')
      .attr('x', 24)
      .attr('y', 56)
      .attr('width', 124)
      .attr('height', 108)
      .attr('rx', 6)
      .attr('fill', C.paper)
      .attr('stroke', C.red)
      .attr('stroke-width', 1.8)
      .attr('stroke-dasharray', '5 4');
    src
      .append('circle')
      .attr('cx', 86)
      .attr('cy', 95)
      .attr('r', 20)
      .attr('fill', C.redSoft)
      .attr('stroke', C.red)
      .attr('stroke-width', 1.6);
    src
      .append('text')
      .attr('x', 86)
      .attr('y', 102)
      .attr('text-anchor', 'middle')
      .attr('fill', C.red)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 18)
      .attr('font-weight', 700)
      .text('?');
    src
      .append('text')
      .attr('x', 86)
      .attr('y', 134)
      .attr('text-anchor', 'middle')
      .attr('fill', C.navy)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 9.5)
      .attr('font-weight', 700)
      .text('SIN FUENTE ÚNICA');
    src
      .append('text')
      .attr('x', 86)
      .attr('y', 148)
      .attr('text-anchor', 'middle')
      .attr('fill', C.muted)
      .attr('font-size', 9)
      .text('Repositorio ausente');

    // Líneas rotas hacia 3 versiones distintas
    const versions = [
      { y: 26, name: 'plantilla_v1.doc', tag: 'Márgenes ≠', color: C.navy },
      { y: 86, name: 'auto_copia_2024', tag: 'Encabezado ≠', color: C.gold },
      { y: 146, name: 'formato_propio', tag: 'Cláusulas ≠', color: C.red },
    ];

    versions.forEach((ver, idx) => {
      // Conector roto
      svg
        .append('path')
        .attr('d', `M 152 110 L 188 110 L 188 ${ver.y + 24} L 216 ${ver.y + 24}`)
        .attr('fill', 'none')
        .attr('stroke', C.red)
        .attr('stroke-width', 1.5)
        .attr('stroke-dasharray', '3 3')
        .attr('marker-end', `url(#arr-red-${id})`);

      // Tarjeta versión
      const vg = svg.append('g');
      vg.append('rect')
        .attr('x', 222)
        .attr('y', ver.y)
        .attr('width', 164)
        .attr('height', 48)
        .attr('rx', 3)
        .attr('fill', C.white)
        .attr('stroke', ver.color)
        .attr('stroke-width', 1.6);
      vg.append('rect')
        .attr('x', 222)
        .attr('y', ver.y)
        .attr('width', 6)
        .attr('height', 48)
        .attr('fill', ver.color);
      vg.append('text')
        .attr('x', 236)
        .attr('y', ver.y + 19)
        .attr('fill', C.navy)
        .attr('font-family', 'IBM Plex Mono')
        .attr('font-size', 10)
        .attr('font-weight', 700)
        .text(ver.name);
      vg.append('text')
        .attr('x', 236)
        .attr('y', ver.y + 36)
        .attr('fill', ver.color)
        .attr('font-family', 'IBM Plex Mono')
        .attr('font-size', 9.5)
        .attr('font-weight', 600)
        .text(`Funcionario ${idx + 1} · ${ver.tag}`);

      // Flecha hacia Sello Rama Judicial (derecha)
      svg
        .append('path')
        .attr('d', `M 390 ${ver.y + 24} L 422 110`)
        .attr('fill', 'none')
        .attr('stroke', C.navy)
        .attr('stroke-width', 1.4)
        .attr('stroke-dasharray', '3 3');
    });

    // Sello Lineamientos Rama Judicial (derecha)
    const seal = svg.append('g');
    seal
      .append('rect')
      .attr('x', 426)
      .attr('y', 52)
      .attr('width', 114)
      .attr('height', 116)
      .attr('rx', 4)
      .attr('fill', `url(#hatch-navy-${id})`)
      .attr('stroke', C.navy)
      .attr('stroke-width', 1.8);
    seal
      .append('circle')
      .attr('cx', 483)
      .attr('cy', 88)
      .attr('r', 20)
      .attr('fill', C.goldSoft)
      .attr('stroke', C.gold)
      .attr('stroke-width', 2);
    seal
      .append('text')
      .attr('x', 483)
      .attr('y', 93)
      .attr('text-anchor', 'middle')
      .attr('fill', C.red)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 16)
      .attr('font-weight', 700)
      .text('≠');
    seal
      .append('text')
      .attr('x', 483)
      .attr('y', 128)
      .attr('text-anchor', 'middle')
      .attr('fill', C.navy)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 9.5)
      .attr('font-weight', 700)
      .text('LINEAMIENTOS');
    seal
      .append('text')
      .attr('x', 483)
      .attr('y', 143)
      .attr('text-anchor', 'middle')
      .attr('fill', C.navy)
      .attr('font-size', 10)
      .attr('font-weight', 700)
      .text('Rama Judicial');
    seal
      .append('text')
      .attr('x', 483)
      .attr('y', 157)
      .attr('text-anchor', 'middle')
      .attr('fill', C.red)
      .attr('font-size', 9)
      .attr('font-weight', 600)
      .text('Inconsistencia');
  }

  // =========================================================================
  // ILUSTRACIÓN 4: CONGESTIÓN Y DEMORA AL CIUDADANO (Embudo bloqueado -> Procesos de Familia)
  // =========================================================================
  {
    const id = 'illus-congestion';
    const svg = initSvg(id);

    // 4 Procesos Sensibles de Familia en cola (izquierda)
    const cases = [
      ['Cuotas Alimentarias', C.red],
      ['Custodias', C.navy],
      ['Divorcios', C.navy],
      ['Medidas Protección', C.red],
    ];

    cases.forEach(([label, color], i) => {
      const cy = 22 + i * 46;
      const g = svg.append('g');
      g.append('rect')
        .attr('x', 20)
        .attr('y', cy)
        .attr('width', 166)
        .attr('height', 34)
        .attr('rx', 3)
        .attr('fill', C.white)
        .attr('stroke', color)
        .attr('stroke-width', 1.5);
      // Icono persona/expediente simple
      g.append('circle').attr('cx', 36).attr('cy', cy + 13).attr('r', 4.5).attr('fill', color);
      g.append('path')
        .attr('d', `M 28 ${cy + 27} Q 36 ${cy + 19} 44 ${cy + 27}`)
        .attr('fill', 'none')
        .attr('stroke', color)
        .attr('stroke-width', 1.8);

      g.append('text')
        .attr('x', 52)
        .attr('y', cy + 21)
        .attr('fill', C.navy)
        .attr('font-size', 10.5)
        .attr('font-weight', 700)
        .text(label);

      // Flechas convergiendo al embudo
      svg
        .append('path')
        .attr('d', `M 190 ${cy + 17} L 238 108`)
        .attr('fill', 'none')
        .attr('stroke', color)
        .attr('stroke-width', 1.5)
        .attr('marker-end', `url(#arr-red-${id})`);
    });

    // Embudo / Cuello de Botella visual (centro)
    const funnel = svg.append('g');
    funnel
      .append('polygon')
      .attr('points', '244,44 352,44 316,102 316,122 280,122 280,102')
      .attr('fill', `url(#hatch-red-${id})`)
      .attr('stroke', C.red)
      .attr('stroke-width', 2);

    funnel
      .append('rect')
      .attr('x', 266)
      .attr('y', 56)
      .attr('width', 64)
      .attr('height', 22)
      .attr('rx', 2)
      .attr('fill', C.red);
    funnel
      .append('text')
      .attr('x', 298)
      .attr('y', 71)
      .attr('text-anchor', 'middle')
      .attr('fill', C.white)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 9.5)
      .attr('font-weight', 700)
      .text('ATASCO');

    // Barrera de tiempo debajo del embudo
    funnel
      .append('rect')
      .attr('x', 244)
      .attr('y', 142)
      .attr('width', 108)
      .attr('height', 38)
      .attr('rx', 3)
      .attr('fill', C.navy);
    funnel
      .append('text')
      .attr('x', 298)
      .attr('y', 159)
      .attr('text-anchor', 'middle')
      .attr('fill', C.goldSoft)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 9.5)
      .attr('font-weight', 700)
      .text('LENTITUD');
    funnel
      .append('text')
      .attr('x', 298)
      .attr('y', 173)
      .attr('text-anchor', 'middle')
      .attr('fill', C.white)
      .attr('font-size', 9.5)
      .text('Documental');

    // Salida lenta hacia el Ciudadano (derecha)
    svg
      .append('path')
      .attr('d', 'M 358 108 L 404 108')
      .attr('stroke', C.red)
      .attr('stroke-width', 2)
      .attr('stroke-dasharray', '4 3')
      .attr('marker-end', `url(#arr-red-${id})`);

    const cit = svg.append('g');
    cit
      .append('rect')
      .attr('x', 410)
      .attr('y', 44)
      .attr('width', 130)
      .attr('height', 128)
      .attr('rx', 4)
      .attr('fill', C.redSoft)
      .attr('stroke', C.red)
      .attr('stroke-width', 1.8);

    // Línea de tiempo demorada
    cit
      .append('line')
      .attr('x1', 426)
      .attr('y1', 88)
      .attr('x2', 524)
      .attr('y2', 88)
      .attr('stroke', C.navy)
      .attr('stroke-width', 2);
    [432, 456, 480, 504, 520].forEach((tx, idx) => {
      cit
        .append('rect')
        .attr('x', tx - 4)
        .attr('y', 78)
        .attr('width', 8)
        .attr('height', 20)
        .attr('fill', idx >= 3 ? C.red : C.white)
        .attr('stroke', C.navy)
        .attr('stroke-width', 1.2);
    });

    cit
      .append('text')
      .attr('x', 475)
      .attr('y', 124)
      .attr('text-anchor', 'middle')
      .attr('fill', C.red)
      .attr('font-family', 'IBM Plex Mono')
      .attr('font-size', 10.5)
      .attr('font-weight', 700)
      .text('DEMORA EN');
    cit
      .append('text')
      .attr('x', 475)
      .attr('y', 140)
      .attr('text-anchor', 'middle')
      .attr('fill', C.navy)
      .attr('font-size', 11)
      .attr('font-weight', 700)
      .text('Atención al');
    cit
      .append('text')
      .attr('x', 475)
      .attr('y', 155)
      .attr('text-anchor', 'middle')
      .attr('fill', C.navy)
      .attr('font-size', 11)
      .attr('font-weight', 700)
      .text('Ciudadano');
  }
});
