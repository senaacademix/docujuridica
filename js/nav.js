(function () {
  const SLIDES = [
    { num: 1, rootPath: 'index.html', subPath: '../index.html', label: '1. Portada' },
    { num: 2, rootPath: 'slides/slide2.html', subPath: 'slide2.html', label: '2. ¿Qué es DocuJurídica?' },
    { num: 3, rootPath: 'slides/slide3.html', subPath: 'slide3.html', label: '3. Problema' },
    { num: 4, rootPath: 'slides/slide4.html', subPath: 'slide4.html', label: '4. Objetivo' },
    { num: 5, rootPath: 'slides/slide5.html', subPath: 'slide5.html', label: '5. Alcance y Validación' },
    { num: 6, rootPath: 'slides/slide6.html', subPath: 'slide6.html', label: '6. Solución IA (Flujo)' },
    { num: 7, rootPath: 'slides/slide7.html', subPath: 'slide7.html', label: '7. Resultados (Vistas)' },
    { num: 8, rootPath: 'slides/slide8.html', subPath: 'slide8.html', label: '8. Arquitectura' },
    { num: 9, rootPath: 'slides/slide9.html', subPath: 'slide9.html', label: '9. Conclusiones' },
    { num: 10, rootPath: 'slides/slide10.html', subPath: 'slide10.html', label: '10. Gracias' },
  ];

  document.addEventListener('DOMContentLoaded', () => {
    if (window.lucide) {
      window.lucide.createIcons();
    }

    const currentNum = parseInt(document.body.dataset.slide || '1', 10);
    const currentIndex = Math.max(0, SLIDES.findIndex((s) => s.num === currentNum));
    const inRoot = currentNum === 1;

    const getHref = (slide) => (inRoot ? slide.rootPath : slide.subPath);
    const prevSlide = currentIndex > 0 ? getHref(SLIDES[currentIndex - 1]) : null;
    const nextSlide = currentIndex < SLIDES.length - 1 ? getHref(SLIDES[currentIndex + 1]) : null;

    const navRoot = document.getElementById('slide-nav');
    if (navRoot) {
      const prevBtn = document.createElement('a');
      prevBtn.className = `nav-btn${prevSlide ? '' : ' disabled'}`;
      prevBtn.textContent = '← Anterior';
      if (prevSlide) prevBtn.href = prevSlide;

      const select = document.createElement('select');
      select.className = 'nav-select';
      select.setAttribute('aria-label', 'Ir a diapositiva');
      SLIDES.forEach((s, idx) => {
        const opt = document.createElement('option');
        opt.value = getHref(s);
        opt.textContent = s.label;
        if (idx === currentIndex) opt.selected = true;
        select.appendChild(opt);
      });
      select.addEventListener('change', (e) => {
        window.location.href = e.target.value;
      });

      const nextBtn = document.createElement('a');
      nextBtn.className = `nav-btn${nextSlide ? '' : ' disabled'}`;
      nextBtn.textContent = 'Siguiente →';
      if (nextSlide) nextBtn.href = nextSlide;

      navRoot.appendChild(prevBtn);
      navRoot.appendChild(select);
      navRoot.appendChild(nextBtn);
    }

    document.addEventListener('keydown', (e) => {
      if (e.target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight' && nextSlide) {
        window.location.href = nextSlide;
      } else if (e.key === 'ArrowLeft' && prevSlide) {
        window.location.href = prevSlide;
      }
    });
  });
})();
