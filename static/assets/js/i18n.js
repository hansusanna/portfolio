(function(){
  const state = { lang: 'ko', dict: {} };
  const $ = (sel)=>document.querySelector(sel);

  async function load(lang){
    const [siteRes, projRes] = await Promise.all([
      fetch(`assets/data/site.${lang}.json`),
      fetch(`assets/data/projects.${lang}.json`),
    ]);
    state.dict.site = await siteRes.json();
    state.dict.projects = await projRes.json();
    state.lang = lang;
    render();
    document.documentElement.lang = lang === 'ko' ? 'ko' : 'en';
    // OG locale swap (optional for SPA-like static pages)
    const ogLocale = document.querySelector('meta[property="og:locale"]');
    if(ogLocale) ogLocale.setAttribute('content', lang==='ko' ? 'ko_KR' : 'en_US');
  }

  function t(path, fallback=''){
    return path.split('.').reduce((o,k)=>o?.[k], state.dict.site) ?? fallback;
  }

  function render(){
    // Brand
    const brand = $('#brand'); if(brand) brand.textContent = state.dict.site.brand;
    // Simple i18n text nodes
    document.querySelectorAll('[data-i18n]').forEach(el=>{
      const key = el.getAttribute('data-i18n');
      const val = t(key, el.textContent);
      el.textContent = val;
    });
    // Projects grid
    const grid = $('#project-grid'); if(!grid) return;
    grid.innerHTML = '';
    state.dict.projects.list.forEach(item=>{
      const col = document.createElement('div');
      col.className = 'col-12 col-md-6 col-lg-4';
      col.innerHTML = `
        <article class="card h-100 shadow-sm project-card">
          <img src="${item.thumb}" class="card-img-top" alt="${item.title}" />
          <div class="card-body d-flex flex-column gap-2">
            <h3 class="h5 card-title">${item.title}</h3>
            <p class="card-text small text-body-secondary">${item.desc}</p>
            <ul class="list-inline small m-0">${item.tags.map(t=>`<li class="list-inline-item badge text-bg-light">${t}</li>`).join('')}</ul>
          </div>
        </article>`;
      grid.appendChild(col);
    });
  }

  window.i18nLoad = load;
})();