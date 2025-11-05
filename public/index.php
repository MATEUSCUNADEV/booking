<?php /* Página principal */ ?>
<!doctype html>
<html lang="pt">
<?php include __DIR__ . '/inc/head.php'; ?>
<body>

<?php include __DIR__ . '/inc/header.php'; ?>

<!-- HERO (vídeo local) -->
<section class="hero">
  <!-- COLOCA O TEU VÍDEO EM /assets/video/banner.mp4 -->
  <!-- Podes trocar o nome do ficheiro aqui em "src" -->
  <video class="hero-video" src="/assets/video/banner.mp4" autoplay muted loop playsinline></video>

  <div class="content">
    <div class="container">
      <h1>Descobre lodges, hotéis e praias em Moçambique</h1>
      <p>Compara preços, vê fotos e reserva em segundos — estilo leve e colorido.</p>

      <div class="search">
        <form id="searchForm">
          <div class="field"><label>Destino</label><input type="text" name="dest" placeholder="Vilankulo, Tofo, Pemba"></div>
          <div class="field"><label>Check-in</label><input type="date" name="cin"></div>
          <div class="field"><label>Check-out</label><input type="date" name="cout"></div>
          <div class="field"><label>Hóspedes</label><input type="number" name="guests" min="1" value="2"></div>
          <div class="field"><label>Tipo</label>
            <select name="tipo"><option>Qualquer</option><option>Hotel</option><option>Lodge</option><option>Resort</option></select>
          </div>
          <div class="field" style="display:flex;align-items:flex-end">
            <button type="button" id="btnBuscar" class="btn btn-primary" style="width:100%"><i class="ri-search-line"></i> Pesquisar</button>
          </div>
        </form>
      </div>

    </div>
  </div>
</section>

<!-- DESTINOS POPULARES (imagens locais) -->
<section class="section" id="destinos">
  <div class="container">
    <h2>Destinos populares</h2>
    <div class="swiper gmz-swiper">
      <div class="swiper-wrapper">
        <!-- COLOCA AS TUAS IMAGENS EM /assets/img/destinos/ (podes manter estes nomes) -->
        <div class="swiper-slide"><img loading="lazy" src="/assets/img/destinos/ponta-do-ouro.jpg" alt="Ponta do Ouro"></div>
        <div class="swiper-slide"><img loading="lazy" src="/assets/img/destinos/inhaca.jpg" alt="Ilha da Inhaca"></div>
        <div class="swiper-slide"><img loading="lazy" src="/assets/img/destinos/bazaruto.jpg" alt="Bazaruto"></div>
        <div class="swiper-slide"><img loading="lazy" src="/assets/img/destinos/tofo.jpg" alt="Tofo"></div>
        <div class="swiper-slide"><img loading="lazy" src="/assets/img/destinos/gorongosa.jpg" alt="Gorongosa"></div>
        <div class="swiper-slide"><img loading="lazy" src="/assets/img/destinos/ilha de mocambique.jpg" alt="Ilha de Moçambique"></div>
      </div>
      <div class="swiper-pagination"></div>
      <div class="swiper-button-prev"></div>
      <div class="swiper-button-next"></div>
    </div>
  </div>
</section>

<!-- LISTA / EXPLORAR -->
<section class="section" id="explorar">
  <div class="container">
    <div class="toolbar">
      <div class="chips">
        <button class="chip is-active" data-filter="*">Todos</button>
        <button class="chip" data-filter="Praia">Praia</button>
        <button class="chip" data-filter="Safári">Safári</button>
        <button class="chip" data-filter="Luxo">Luxo</button>
        <button class="chip" data-filter="Económico">Económico</button>
      </div>
      <div style="display:flex;align-items:center;gap:8px">
        <label for="ordenar">Ordenar:</label>
        <select id="ordenar" class="sel">
          <option value="popular">Mais populares</option>
          <option value="price-asc">Preço: menor → maior</option>
          <option value="price-desc">Preço: maior → menor</option>
          <option value="rating">Melhor avaliação</option>
        </select>
      </div>
    </div>
    <div class="grid" id="grid"></div>
  </div>
</section>

<!-- MAPA -->
<section class="section map" id="mapa">
  <div class="container">
    <h2>Onde estamos</h2>
    <iframe
      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d9458.970662471042!2d32.57318168194987!3d-25.966667236946897!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1ee699b7d8f82e27%3A0xf1af230c1680ef2e!2sMaputo%2C%20Mo%C3%A7ambique!5e0!3m2!1spt-PT!2smz!4v1730220900000!5m2!1spt-PT!2smz"
      loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
  </div>
</section>

<!-- COMPARE BAR -->
<div class="compare-bar" id="compareBar">
  <div id="compareList" style="display:flex;gap:8px"></div>
  <button class="btn btn-ghost" id="btnClear"><i class="ri-close-line"></i> Limpar</button>
  <button class="btn btn-primary" id="btnCompare"><i class="ri-side-bar-fill"></i> Comparar</button>
</div>

<!-- MODAL DETALHES -->
<div class="modal" id="modalDetails" aria-hidden="true">
  <div class="modal-card">
    <div class="modal-header">
      <strong id="dTitle">Detalhes</strong>
      <button class="modal-close" data-close="#modalDetails"><i class="ri-close-line"></i></button>
    </div>
    <div class="modal-body">
      <div class="details">
        <div>
          <!-- GALERIA (usa só as TUAS fotos) -->
          <div class="swiper gallery" id="gallery">
            <div class="swiper-wrapper" id="gallerySlides"></div>
            <div class="swiper-pagination"></div>
          </div>

          <div class="info-grid">
            <div class="info-card">
              <h4><i class="ri-phone-line"></i> Contactos</h4>
              <ul id="dContacts" style="margin:0;padding-left:18px"></ul>
            </div>
            <div class="info-card">
              <h4><i class="ri-map-pin-2-line"></i> Localização</h4>
              <p id="dLocation" style="margin:0 0 8px"></p>
              <div class="map"><iframe id="dMap" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
            </div>
          </div>

          <div class="info-card" style="margin-top:12px">
            <h4><i class="ri-check-double-line"></i> Incluído no pacote</h4>
            <ul id="dIncluded" style="margin:0;padding-left:18px"></ul>
          </div>

          <!-- PACOTES & PREÇOS (tipo Booking) -->
          <div class="info-card" style="margin-top:12px">
            <h4><i class="ri-price-tag-3-line"></i> Pacotes & preços</h4>
            <div id="dPackages" class="pk-wrap"><!-- tabela gerada via JS --></div>
          </div>
        </div>

        <aside>
          <div class="booking-box">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <div class="price"><span>desde</span> <strong id="dPrice">MT —</strong> <span>/ noite</span></div>
              <span class="badge"><i class="ri-star-fill"></i> <span id="dRating">4.8</span></span>
            </div>
            <div class="row" style="margin-top:10px">
              <input type="date" id="bIn" placeholder="Check-in">
              <input type="date" id="bOut" placeholder="Check-out">
            </div>
            <div class="row" style="margin-top:10px">
              <input type="number" id="bGuests" min="1" value="2" placeholder="Hóspedes">
              <select id="bRooms"><option>1 quarto</option><option>2 quartos</option><option>3 quartos</option></select>
            </div>
            <button class="btn btn-primary" id="btnBook"><i class="ri-flashlight-line"></i> Reservar agora</button>
            <p style="color:#64748b;font-size:12px;margin:8px 0 0">* Valor final será confirmado pela equipa GoMoz.</p>
          </div>
        </aside>
      </div>
    </div>
  </div>
</div>

<!-- MODAL COMPARAR -->
<div class="modal" id="modalCompare" aria-hidden="true">
  <div class="modal-card">
    <div class="modal-header">
      <strong>Comparação de alojamentos</strong>
      <button class="modal-close" data-close="#modalCompare"><i class="ri-close-line"></i></button>
    </div>
    <div class="modal-body" id="compareTable"></div>
  </div>
</div>

<?php include __DIR__ . '/inc/footer.php'; ?>
</body>
</html>
