// Páginas de lançamentos: galeria ampliável, mapa e vídeo carregados só no clique.
(() => {
  // lightbox por grupo (fotos / plantas)
  document.querySelectorAll('[data-lb]').forEach(grupo => {
    const itens = () => [...grupo.querySelectorAll('.emp-gal__btn')].filter(b => b.querySelector('img'));
    let lb, img, cap, n = 0, voltar;
    const criar = () => {
      lb = document.createElement('div');
      lb.className = 'lb'; lb.hidden = true;
      lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true'); lb.setAttribute('aria-label', 'Imagens ampliadas');
      lb.innerHTML = '<button type="button" class="lb__x" aria-label="Fechar"><i class="ti ti-x"></i></button>' +
        '<button type="button" class="lb__nav lb__prev" aria-label="Anterior"><i class="ti ti-chevron-left"></i></button>' +
        '<button type="button" class="lb__nav lb__next" aria-label="Próxima"><i class="ti ti-chevron-right"></i></button>' +
        '<figure class="lb__fig"><img alt=""><figcaption class="lb__cap"></figcaption></figure>';
      document.body.appendChild(lb);
      img = lb.querySelector('img'); cap = lb.querySelector('.lb__cap');
      lb.addEventListener('click', e => {
        if (e.target.closest('.lb__x') || e.target === lb || e.target.classList.contains('lb__fig')) return fechar();
        if (e.target.closest('.lb__prev')) mostrar(n - 1);
        if (e.target.closest('.lb__next')) mostrar(n + 1);
      });
      document.addEventListener('keydown', e => {
        if (lb.hidden) return;
        if (e.key === 'Escape') fechar();
        if (e.key === 'ArrowLeft') mostrar(n - 1);
        if (e.key === 'ArrowRight') mostrar(n + 1);
      });
      let x0 = null;
      lb.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', e => {
        if (x0 === null) return;
        const dx = e.changedTouches[0].clientX - x0; x0 = null;
        if (Math.abs(dx) > 40) mostrar(n + (dx < 0 ? 1 : -1));
      });
    };
    const mostrar = k => {
      const l = itens(); if (!l.length) return;
      n = (k + l.length) % l.length;
      img.src = l[n].dataset.src; img.alt = l[n].dataset.cap;
      cap.textContent = `${l[n].dataset.cap}  ·  ${n + 1}/${l.length}`;
      lb.querySelectorAll('.lb__nav').forEach(b => { b.hidden = l.length < 2; });
    };
    const fechar = () => { lb.hidden = true; document.body.style.overflow = ''; if (voltar) voltar.focus(); };
    grupo.addEventListener('click', e => {
      const b = e.target.closest('.emp-gal__btn');
      if (!b || !b.querySelector('img')) return;
      if (!lb) criar();
      voltar = b; mostrar(itens().indexOf(b));
      lb.hidden = false; document.body.style.overflow = 'hidden';
      lb.querySelector('.lb__x').focus();
    });
  });

  // mapa do Google só depois do clique (privacidade)
  document.querySelectorAll('.det__mapbtn[data-map]').forEach(b => b.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = 'https://www.google.com/maps?q=' + encodeURIComponent(b.dataset.map) + '&output=embed';
    f.loading = 'lazy'; f.title = 'Mapa'; f.referrerPolicy = 'no-referrer-when-downgrade';
    b.replaceWith(f);
  }));

  // vídeo do YouTube só depois do clique
  document.querySelectorAll('.emp-video__btn[data-yt]').forEach(b => b.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = 'https://www.youtube-nocookie.com/embed/' + b.dataset.yt + '?autoplay=1&rel=0';
    f.title = 'Vídeo do empreendimento';
    f.allow = 'autoplay; encrypted-media; picture-in-picture'; f.allowFullscreen = true;
    b.replaceWith(f);
  }));
})();

// confere quais fotos existem (as imagens são lazy) e esconde a seção se não houver nenhuma
document.querySelectorAll('.emp-gal').forEach(g => {
  const figs = [...g.querySelectorAll('figure')];
  Promise.all(figs.map(f => {
    const src = f.querySelector('.emp-gal__btn').dataset.src;
    return fetch(src, { method: 'HEAD' }).then(r => { if (!r.ok) f.remove(); }).catch(() => {});
  })).then(() => { if (!g.querySelector('figure')) g.closest('section').hidden = true; });
});
