/* ------------ HELPERS ------------ */
const $ = (s) => document.querySelector(s);
const $$ = (s) => [...document.querySelectorAll(s)];
const formatMT = (n) => 'MT ' + n.toLocaleString('pt-MZ');

const grid = $("#grid");
const bar = $("#compareBar");
const list = $("#compareList");
const chosen = new Map();

/* ------------ DADOS (usa SÓ assets locais) -------------- */
/*
  COLOCA AS TUAS FOTOS em:
    /assets/img/destinos/<nome>-1.jpg
    /assets/img/destinos/<nome>-2.jpg
    /assets/img/destinos/<nome>-3.jpg
  e o vídeo geral do herói em:
    /assets/video/banner.mp4
*/
const STAYS = [
  {
    id:'vilankulo-bay', nome:'Vilankulo Bay Lodge', tipo:'Lodge',
    tags:['Praia','Luxo','Piscina'], preco:14500, rating:4.8, cidade:'Vilankulo',
    fotos:[
      '/assets/img/destinos/vilanculo.jpg', // <-- COLOCA AQUI
      '/assets/img/destinos/vilanculo.jpg', // <-- COLOCA AQUI
      '/assets/img/destinos/vilanculo.jpg'  // <-- COLOCA AQUI
    ],
    lat:-22.01, lng:35.32,
    contacto:{tel:'+258 84 000 0000', email:'booking@vilankulobay.example', site:'#'},
    local:'Avenida Marginal, Vilankulo — Inhambane',
    incluido:['Pequeno-almoço','Transfer aeroporto-hotel','Passeio de barco a Bazaruto','Wi-Fi','Piscina'],
    pacotes:[
      {nome:'Standard', noites:1, refeicoes:'PA', preco:14500, inclui:['Wi-Fi','Piscina']},
      {nome:'Romântico', noites:2, refeicoes:'PA+Jantar', preco:28500, inclui:['Decoração romântica','Passeio de barco']},
      {nome:'Família', noites:3, refeicoes:'MP', preco:42000, inclui:['2 crianças grátis','Transfer']}
    ]
  },

  {
    id:'lugar-do-mar', nome:'Lugar do Mar', tipo:'Lodge',
    tags:['Praia','Romântico'], preco:10200, rating:4.5, cidade:'Praia do Tofo',
    fotos:[
      '/assets/img/destinos/lugar.jpg',
      '/assets/img/destinos/lugar.jpg',
      '/assets/img/destinos/lugar.jpg'
    ],
    lat:-23.86, lng:35.53,
    contacto:{tel:'+258 86 111 1111', email:'reservas@lugardomar.example', site:'#'},
    local:'Praia do Tofo — Inhambane',
    incluido:['Pequeno-almoço','Acesso à praia','Snorkeling','Wi-Fi'],
    pacotes:[
      {nome:'Vista Mar', noites:1, refeicoes:'PA', preco:10200, inclui:['Acesso praia']},
      {nome:'Snorkel+', noites:2, refeicoes:'MP', preco:19900, inclui:['Snorkeling guiado']}
    ]
  },

  {
    id:'macaneta-escape', nome:'Macaneta Beach Escape', tipo:'Lodge',
    tags:['Praia','Económico'], preco:5600, rating:4.1, cidade:'Macaneta (Marracuene)',
    fotos:[
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg'
    ],
    lat:-25.79, lng:32.69,
    contacto:{tel:'+258 84 333 3333', email:'info@macaneta.example', site:'#'},
    local:'Peninsula da Macaneta — Maputo',
    incluido:['Pequeno-almoço','Acesso à praia','Estacionamento','Wi-Fi'],
    pacotes:[
      {nome:'Económico', noites:1, refeicoes:'PA', preco:5600, inclui:['Estacionamento']},
      {nome:'Fim-de-semana', noites:2, refeicoes:'PA', preco:10900, inclui:['Late check-out']}
    ]
  },
  {
    id:'macaneta-escape', nome:'Macaneta Beach Escape', tipo:'Lodge',
    tags:['Praia','Económico'], preco:5600, rating:4.1, cidade:'Macaneta (Marracuene)',
    fotos:[
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg'
    ],
    lat:-25.79, lng:32.69,
    contacto:{tel:'+258 84 333 3333', email:'info@macaneta.example', site:'#'},
    local:'Peninsula da Macaneta — Maputo',
    incluido:['Pequeno-almoço','Acesso à praia','Estacionamento','Wi-Fi'],
    pacotes:[
      {nome:'Económico', noites:1, refeicoes:'PA', preco:5600, inclui:['Estacionamento']},
      {nome:'Fim-de-semana', noites:2, refeicoes:'PA', preco:10900, inclui:['Late check-out']}
    ]
  },
  {
    id:'macaneta-escape', nome:'Macaneta Beach Escape', tipo:'Lodge',
    tags:['Praia','Económico'], preco:5600, rating:4.1, cidade:'Macaneta (Marracuene)',
    fotos:[
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg'
    ],
    lat:-25.79, lng:32.69,
    contacto:{tel:'+258 84 333 3333', email:'info@macaneta.example', site:'#'},
    local:'Peninsula da Macaneta — Maputo',
    incluido:['Pequeno-almoço','Acesso à praia','Estacionamento','Wi-Fi'],
    pacotes:[
      {nome:'Económico', noites:1, refeicoes:'PA', preco:5600, inclui:['Estacionamento']},
      {nome:'Fim-de-semana', noites:2, refeicoes:'PA', preco:10900, inclui:['Late check-out']}
    ]
  },
  {
    id:'macaneta-escape', nome:'Macaneta Beach Escape', tipo:'Lodge',
    tags:['Praia','Económico'], preco:5600, rating:4.1, cidade:'Macaneta (Marracuene)',
    fotos:[
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg'
    ],
    lat:-25.79, lng:32.69,
    contacto:{tel:'+258 84 333 3333', email:'info@macaneta.example', site:'#'},
    local:'Peninsula da Macaneta — Maputo',
    incluido:['Pequeno-almoço','Acesso à praia','Estacionamento','Wi-Fi'],
    pacotes:[
      {nome:'Económico', noites:1, refeicoes:'PA', preco:5600, inclui:['Estacionamento']},
      {nome:'Fim-de-semana', noites:2, refeicoes:'PA', preco:10900, inclui:['Late check-out']}
    ]
  },
  {
    id:'macaneta-escape', nome:'Macaneta Beach Escape', tipo:'Lodge',
    tags:['Praia','Económico'], preco:5600, rating:4.1, cidade:'Macaneta (Marracuene)',
    fotos:[
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg'
    ],
    lat:-25.79, lng:32.69,
    contacto:{tel:'+258 84 333 3333', email:'info@macaneta.example', site:'#'},
    local:'Peninsula da Macaneta — Maputo',
    incluido:['Pequeno-almoço','Acesso à praia','Estacionamento','Wi-Fi'],
    pacotes:[
      {nome:'Económico', noites:1, refeicoes:'PA', preco:5600, inclui:['Estacionamento']},
      {nome:'Fim-de-semana', noites:2, refeicoes:'PA', preco:10900, inclui:['Late check-out']}
    ]
  },
  {
    id:'macaneta-escape', nome:'Macaneta Beach Escape', tipo:'Lodge',
    tags:['Praia','Económico'], preco:5600, rating:4.1, cidade:'Macaneta (Marracuene)',
    fotos:[
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg'
    ],
    lat:-25.79, lng:32.69,
    contacto:{tel:'+258 84 333 3333', email:'info@macaneta.example', site:'#'},
    local:'Peninsula da Macaneta — Maputo',
    incluido:['Pequeno-almoço','Acesso à praia','Estacionamento','Wi-Fi'],
    pacotes:[
      {nome:'Económico', noites:1, refeicoes:'PA', preco:5600, inclui:['Estacionamento']},
      {nome:'Fim-de-semana', noites:2, refeicoes:'PA', preco:10900, inclui:['Late check-out']}
    ]
  },
  {
    id:'macaneta-escape', nome:'Macaneta Beach Escape', tipo:'Lodge',
    tags:['Praia','Económico'], preco:5600, rating:4.1, cidade:'Macaneta (Marracuene)',
    fotos:[
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg'
    ],
    lat:-25.79, lng:32.69,
    contacto:{tel:'+258 84 333 3333', email:'info@macaneta.example', site:'#'},
    local:'Peninsula da Macaneta — Maputo',
    incluido:['Pequeno-almoço','Acesso à praia','Estacionamento','Wi-Fi'],
    pacotes:[
      {nome:'Económico', noites:1, refeicoes:'PA', preco:5600, inclui:['Estacionamento']},
      {nome:'Fim-de-semana', noites:2, refeicoes:'PA', preco:10900, inclui:['Late check-out']}
    ]
  },
  {
    id:'macaneta-escape', nome:'Macaneta Beach Escape', tipo:'Lodge',
    tags:['Praia','Económico'], preco:5600, rating:4.1, cidade:'Macaneta (Marracuene)',
    fotos:[
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg'
    ],
    lat:-25.79, lng:32.69,
    contacto:{tel:'+258 84 333 3333', email:'info@macaneta.example', site:'#'},
    local:'Peninsula da Macaneta — Maputo',
    incluido:['Pequeno-almoço','Acesso à praia','Estacionamento','Wi-Fi'],
    pacotes:[
      {nome:'Económico', noites:1, refeicoes:'PA', preco:5600, inclui:['Estacionamento']},
      {nome:'Fim-de-semana', noites:2, refeicoes:'PA', preco:10900, inclui:['Late check-out']}
    ]
  },
  {
    id:'macaneta-escape', nome:'Macaneta Beach Escape', tipo:'Lodge',
    tags:['Praia','Económico'], preco:5600, rating:4.1, cidade:'Macaneta (Marracuene)',
    fotos:[
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg',
      '/assets/img/destinos/macaneta.jpg'
    ],
    lat:-25.79, lng:32.69,
    contacto:{tel:'+258 84 333 3333', email:'info@macaneta.example', site:'#'},
    local:'Peninsula da Macaneta — Maputo',
    incluido:['Pequeno-almoço','Acesso à praia','Estacionamento','Wi-Fi'],
    pacotes:[
      {nome:'Económico', noites:1, refeicoes:'PA', preco:5600, inclui:['Estacionamento']},
      {nome:'Fim-de-semana', noites:2, refeicoes:'PA', preco:10900, inclui:['Late check-out']}
    ]
  },

  // ...adiciona mais stays seguindo o mesmo padrão, sempre com fotos locais
];

/* ------------ SWIPERS ------------ */
if (document.querySelector('.gmz-swiper')) {
  new Swiper('.gmz-swiper',{slidesPerView:1,spaceBetween:12,loop:true,centeredSlides:true,
    pagination:{el:'.gmz-swiper .swiper-pagination',clickable:true},
    navigation:{nextEl:'.gmz-swiper .swiper-button-next',prevEl:'.gmz-swiper .swiper-button-prev'},
    autoplay:{delay:2600,disableOnInteraction:false},
    breakpoints:{640:{slidesPerView:2},960:{slidesPerView:3}}
  });
}

/* ------------ RENDER LIST ------------ */
const cardTpl = (x) => `
  <article class="card" data-id="${x.id}">
    <div class="media">
      <div class="skeleton"></div>
      <img src="${x.fotos[0]}" alt="${x.nome}" onload="this.previousElementSibling.remove();this.style.opacity=1;">
      <div class="fav" title="Guardar"><i class="ri-heart-3-line"></i></div>
    </div>
    <div class="body">
      <h3>${x.nome}</h3>
      <div class="meta">
        <span class="badge2"><i class="ri-hotel-line"></i> ${x.tipo}</span>
        <span class="badge2"><i class="ri-map-pin-line"></i> ${x.cidade}</span>
        <span class="badge2"><i class="ri-star-fill"></i> ${x.rating}</span>
      </div>
      <div class="price"><span>desde</span> <strong>${formatMT(x.preco)}</strong> <span>/ noite</span></div>
      <div class="actions">
        <label class="compare"><input type="checkbox" data-compare="${x.id}"> <span>Comparar</span></label>
        <div style="display:flex;gap:8px">
          <button class="btn btn-ghost" data-details="${x.id}"><i class="ri-information-line"></i> Ver</button>
          <button class="btn btn-primary" data-book="${x.id}"><i class="ri-flashlight-line"></i> Reservar</button>
        </div>
      </div>
    </div>
  </article>
`;
function renderList(arr){ grid.innerHTML = arr.map(cardTpl).join(''); attachCardEvents(); }
renderList(STAYS);

/* ------------ FILTER & ORDER ------------ */
$$('.chip').forEach(c=>c.addEventListener('click',()=>{
  $$('.chip').forEach(x=>x.classList.remove('is-active')); c.classList.add('is-active');
  const f=c.dataset.filter;
  const arr = f==='*'? STAYS : STAYS.filter(s=>s.tags.includes(f));
  renderList(arr);
}));
$('#ordenar').addEventListener('change',e=>{
  let arr=[...STAYS];
  if(e.target.value==='price-asc') arr.sort((a,b)=>a.preco-b.preco);
  if(e.target.value==='price-desc') arr.sort((a,b)=>b.preco-a.preco);
  if(e.target.value==='rating') arr.sort((a,b)=>b.rating-a.rating);
  renderList(arr);
});
$('#btnBuscar').addEventListener('click',()=>alert('Pesquisa (frontend): ligar ao backend em seguida.'));

/* ------------ COMPARE ------------ */
function attachCardEvents(){
  $$('[data-compare]').forEach(cb=>{
    cb.addEventListener('change',e=>{
      const id=e.target.getAttribute('data-compare'); const item=STAYS.find(s=>s.id===id);
      if(e.target.checked) chosen.set(id,item); else chosen.delete(id);
      refreshBar();
    });
  });
  $$('[data-details]').forEach(btn=>btn.addEventListener('click',()=>openDetails(btn.getAttribute('data-details'))));
  $$('[data-book]').forEach(btn=>btn.addEventListener('click',()=>openDetails(btn.getAttribute('data-book'),true)));
}
function refreshBar(){
  list.innerHTML=''; chosen.forEach(v=> list.innerHTML+=`<div class="compare-item"><i class="ri-hotel-line"></i>${v.nome}</div>`);
  bar.style.display = chosen.size ? 'flex':'none';
}
$('#btnClear').addEventListener('click',()=>{chosen.clear();refreshBar();});
$('#btnCompare').addEventListener('click',()=>{
  if(chosen.size<2){alert('Selecione pelo menos 2 alojamentos.');return;}
  const cols=[...chosen.values()];
  const rows=[
    {k:'nome',label:'Alojamento'},{k:'cidade',label:'Localização'},
    {k:'tipo',label:'Tipo'},{k:'preco',label:'Preço (desde)'},{k:'rating',label:'Avaliação'},{k:'incluido',label:'Incluído'}
  ];
  let html=`<div style="overflow:auto"><table class="pk-table">
  <thead><tr><th>Item</th>${cols.map(c=>`<th>${c.nome}</th>`).join('')}</tr></thead><tbody>`;
  rows.forEach(r=>{
    html+=`<tr>
      <td style="font-weight:600">${r.label}</td>
      ${cols.map(c=>{
        let v=c[r.k]; if(r.k==='preco') v=formatMT(v)+'/noite'; if(r.k==='incluido') v=c.incluido.join(', ');
        return `<td>${v}</td>`;
      }).join('')}
    </tr>`;
  });
  html+=`</tbody></table></div>`;
  $('#compareTable').innerHTML=html; openModal('#modalCompare');
});

/* ------------ DETAILS MODAL (inclui PACOTES) ------------ */
let gallerySwiper=null;
function openDetails(id, jump=false){
  const x=STAYS.find(s=>s.id===id);
  $('#dTitle').textContent=`${x.nome} — ${x.cidade}`;
  $('#dPrice').textContent=formatMT(x.preco);
  $('#dRating').textContent=x.rating;

  // FOTOS (TODAS as tuas fotos locais do item)
  $('#gallerySlides').innerHTML = x.fotos.map(f=>`<div class="swiper-slide"><img src="${f}" alt=""></div>`).join('');

  // CONTACTOS
  $('#dContacts').innerHTML = `
    <li><strong>Telefone:</strong> ${x.contacto.tel}</li>
    <li><strong>Email:</strong> ${x.contacto.email}</li>
    <li><strong>Website:</strong> ${x.contacto.site && x.contacto.site !== '#' ? `<a href="${x.contacto.site}" target="_blank" rel="noopener">${x.contacto.site}</a>` : '—'}</li>
  `;

  // LOCALIZAÇÃO
  $('#dLocation').textContent = x.local;
  $('#dMap').setAttribute('src',`https://www.google.com/maps?q=${x.lat},${x.lng}&hl=pt-PT&z=13&output=embed`);

  // INCLUÍDO
  $('#dIncluded').innerHTML = x.incluido.map(i=>`<li>${i}</li>`).join('');

  // PACOTES (tipo Booking)
  const pk = x.pacotes || [];
  let pkHtml = `<table class="pk-table">
    <thead><tr><th>Pacote</th><th>Noites</th><th>Refeições</th><th>Inclui</th><th>Preço</th><th></th></tr></thead><tbody>`;
  pk.forEach(p=>{
    pkHtml += `<tr>
      <td>${p.nome}</td>
      <td>${p.noites}</td>
      <td>${p.refeicoes}</td>
      <td>${(p.inclui||[]).map(t=>`<span class="pk-chip">${t}</span>`).join('')}</td>
      <td><strong>${formatMT(p.preco)}</strong></td>
      <td><button class="btn btn-primary" data-select-pk="${x.id}|${p.nome}">Escolher</button></td>
    </tr>`;
  });
  pkHtml += `</tbody></table>`;
  $('#dPackages').innerHTML = pkHtml;

  openModal('#modalDetails', ()=>{
    if(gallerySwiper) gallerySwiper.destroy(true,true);
    gallerySwiper=new Swiper('.gallery',{slidesPerView:1,spaceBetween:10,loop:true,pagination:{el:'.gallery .swiper-pagination',clickable:true}});
    if(jump) $('#btnBook').scrollIntoView({behavior:'smooth'});

    // select package -> só demonstração (ligar ao backend depois)
    $$('[data-select-pk]').forEach(b=>b.addEventListener('click',()=>{
      const [stayId, pkg] = b.getAttribute('data-select-pk').split('|');
      alert(`Pacote seleccionado: ${pkg} — ${STAYS.find(s=>s.id===stayId).nome}`);
    }));
  });
}
$$('[data-close]').forEach(b=>b.addEventListener('click',()=>closeModal(b.getAttribute('data-close'))));
function openModal(sel,onOpen){const m=$(sel);if(!m) return; m.style.display='flex';m.setAttribute('aria-hidden','false');
  m.addEventListener('click',e=>{if(e.target===m) closeModal(sel);},{once:true}); onOpen&&onOpen();}
function closeModal(sel){const m=$(sel);if(!m) return; m.style.display='none'; m.setAttribute('aria-hidden','true');}
$('#btnBook')?.addEventListener('click',()=>alert('Reserva (frontend): no backend iremos guardar e enviar confirmação.'));

/* FOOTER YEAR */
$('#year').textContent=new Date().getFullYear();
