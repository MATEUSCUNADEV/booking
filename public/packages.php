<?php $title = 'Pacotes — GoMoz'; ?>
<?php include __DIR__ . '/inc/head.php'; ?>
<?php include __DIR__ . '/inc/header.php'; ?>

<section class="gmz-subhero">
  <div class="container">
    <h1>Encontre o seu pacote</h1>
    <p>Explore praias, natureza e cidades – filtre por destino e datas.</p>
    <form class="gmz-filters" role="search">
      <div class="field">
        <label>Origem</label>
        <input type="text" placeholder="Maputo" name="from">
      </div>
      <div class="field">
        <label>Destino</label>
        <input type="text" placeholder="Tofo / Bazaruto / Vilankulo" name="to">
      </div>
      <div class="field">
        <label>Ida</label>
        <input type="date" name="date_from">
      </div>
      <div class="field">
        <label>Volta</label>
        <input type="date" name="date_to">
      </div>
      <div class="field">
        <label>Pessoas</label>
        <input type="number" min="1" value="2" name="pax">
      </div>
      <button type="button" class="btn-primary" id="btnApplyFilters">Aplicar</button>
    </form>
  </div>
</section>

<section class="gmz-section">
  <div class="container">
    <div class="gmz-toolbar">
      <div class="chips">
        <button class="chip is-active">Todos</button>
        <button class="chip">Praia</button>
        <button class="chip">Safári</button>
        <button class="chip">Cultural</button>
        <button class="chip">Romântico</button>
      </div>
      <div class="sort">
        <label>Ordenar:</label>
        <select>
          <option>Mais populares</option>
          <option>Preço: menor → maior</option>
          <option>Preço: maior → menor</option>
          <option>Mais recentes</option>
        </select>
      </div>
    </div>

    <div class="gmz-grid gmz-grid--packages">
      <!-- Card -->
      <article class="gmz-card gmz-card--hover">
        <div class="gmz-card__media" style="background-image:url('/assets/img/pacotes/ilha-bazaruto.jpg')"></div>
        <div class="gmz-card__body">
          <h3>Ilha de Bazaruto — 4 noites</h3>
          <p>Voo + Hotel + Transfer</p>
          <ul class="gmz-badges">
            <li>Praia</li><li>All inclusive</li><li>Transfer</li>
          </ul>
        </div>
        <div class="gmz-card__overlay">
          <div>
            <span>desde</span>
            <strong>MT 35.000</strong>
          </div>
          <a class="btn-secondary" href="/booking.php?pkg=bazaruto-4n">Reservar</a>
        </div>
      </article>

      <article class="gmz-card gmz-card--hover">
        <div class="gmz-card__media" style="background-image:url('/assets/img/pacotes/gorongosa.jpg')"></div>
        <div class="gmz-card__body">
          <h3>Parque da Gorongosa — 3 noites</h3>
          <p>Lodge + Safári guiado</p>
          <ul class="gmz-badges">
            <li>Safári</li><li>Natureza</li>
          </ul>
        </div>
        <div class="gmz-card__overlay">
          <div><span>desde</span><strong>MT 27.900</strong></div>
          <a class="btn-secondary" href="/booking.php?pkg=gorongosa-3n">Reservar</a>
        </div>
      </article>

      <article class="gmz-card gmz-card--hover">
        <div class="gmz-card__media" style="background-image:url('/assets/img/pacotes/tofo.jpg')"></div>
        <div class="gmz-card__body">
          <h3>Praia do Tofo — Fim-de-semana</h3>
          <p>Hotel boutique + pequeno-almoço</p>
          <ul class="gmz-badges">
            <li>Praia</li><li>Romântico</li>
          </ul>
        </div>
        <div class="gmz-card__overlay">
          <div><span>desde</span><strong>MT 12.500</strong></div>
          <a class="btn-secondary" href="/booking.php?pkg=tofo-we">Reservar</a>
        </div>
      </article>

      <!-- (duplique mais cards quando quiser) -->
    </div>

    <div class="gmz-pagination">
      <a href="#" class="is-disabled">‹</a>
      <a href="#" class="is-active">1</a>
      <a href="#">2</a>
      <a href="#">3</a>
      <a href="#">›</a>
    </div>
  </div>
</section>

<?php include __DIR__ . '/inc/footer.php'; ?>
