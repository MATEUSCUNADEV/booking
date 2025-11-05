<?php
  $pkg = $_GET['pkg'] ?? 'pacote';
  $title = 'Reserva — ' . ucfirst(str_replace('-', ' ', $pkg)) . ' | GoMoz';
?>
<?php include __DIR__ . '/inc/head.php'; ?>
<?php include __DIR__ . '/inc/header.php'; ?>

<section class="gmz-section">
  <div class="container">
    <h1>Finalizar reserva</h1>
    <div class="gmz-checkout">
      <form class="gmz-form" id="bookingForm">
        <input type="hidden" name="package" value="<?= htmlspecialchars($pkg) ?>">

        <div class="field">
          <label>Nome completo</label>
          <input type="text" name="full_name" placeholder="Ex.: João M." required>
        </div>
        <div class="field">
          <label>Email</label>
          <input type="email" name="email" placeholder="nome@exemplo.com" required>
        </div>
        <div class="field">
          <label>Telefone</label>
          <input type="tel" name="phone" placeholder="+258 8X XXX XXXX">
        </div>

        <div class="grid-2">
          <div class="field">
            <label>Check-in</label>
            <input type="date" name="date_from" required>
          </div>
          <div class="field">
            <label>Check-out</label>
            <input type="date" name="date_to" required>
          </div>
        </div>

        <div class="grid-3">
          <div class="field">
            <label>Adultos</label>
            <input type="number" min="1" value="2" name="adults">
          </div>
          <div class="field">
            <label>Crianças</label>
            <input type="number" min="0" value="0" name="children">
          </div>
          <div class="field">
            <label>Quartos</label>
            <input type="number" min="1" value="1" name="rooms">
          </div>
        </div>

        <div class="field">
          <label>Observações</label>
          <textarea name="notes" rows="4" placeholder="Preferências de quarto, horários de voo, etc."></textarea>
        </div>

        <div class="actions">
          <a class="btn-outline" href="/packages.php">← Voltar</a>
          <button type="button" class="btn-primary" id="btnSubmitBooking">Pedir cotação</button>
        </div>
      </form>

      <aside class="gmz-summary">
        <div class="sum-card">
          <h3>Resumo</h3>
          <ul>
            <li><span>Pacote</span><strong id="sumPkg"><?= htmlspecialchars($pkg) ?></strong></li>
            <li><span>Base</span><strong>desde MT <span id="sumPrice">—</span></strong></li>
            <li><span>Pessoas</span><strong><span id="sumPeople">2</span></strong></li>
            <li><span>Datas</span><strong><span id="sumDates">—</span></strong></li>
          </ul>
          <p class="muted">* Valor final será confirmado pela equipa.</p>
        </div>
      </aside>
    </div>
  </div>
</section>

<?php include __DIR__ . '/inc/footer.php'; ?>
