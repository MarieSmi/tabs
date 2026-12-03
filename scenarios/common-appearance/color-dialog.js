(() => {
  const slot = document.querySelector("[data-color-dialog]");
  const asset = new URL("assets/social-settings/color-eyedropper.svg", document.currentScript.src);
  slot.outerHTML = `<section class="pe social-color" id="socialColor" role="dialog" aria-labelledby="socialColorTitle" hidden>
  <header class="pe__head">
    <h2 class="pe__name pe__name--static" id="socialColorTitle">Цвет</h2>
    <div class="pe__cmds">
      <div class="social-color__tools">
        <button type="button" class="pe__pop-tool" aria-label="Пипетка" disabled><img data-color-eyedropper width="16" height="16" alt=""></button>
        <button type="button" class="pe__reset" aria-label="Сбросить цвет">&#xE629;</button>
      </div>
      <button type="submit" class="pe__done" form="socialColorForm" aria-label="Применить цвет">&#xE75E;</button>
      <button type="button" class="pe__close" aria-label="Закрыть">&#xE66C;</button>
    </div>
  </header>
  <form class="pe__body" id="socialColorForm">
    <div class="pe__card social-color__code">
      <span class="social-color__current" aria-hidden="true"></span>
      <div class="social-color__editors">
        <label class="social-color__format" for="socialColorHex">HEX<span aria-hidden="true">&#xE9AA;</span></label>
        <div class="social-color__values">
          <input class="pe__num-value" id="socialColorHex" name="hex" type="text" placeholder="#" maxlength="7" spellcheck="false" aria-label="Код цвета HEX">
          <label class="social-color__opacity">
            <input class="pe__num-value" name="opacity" type="number" min="0" max="100" required aria-label="Непрозрачность, %">
            <span aria-hidden="true">%</span>
          </label>
        </div>
      </div>
    </div>
    <div class="pe__card social-color__presets">
      <div class="pe__palette" id="socialColorPalette" role="group" aria-label="Палитра"></div>
      <div class="social-color__links">
        <button type="button" class="btn btn--link btn--style-secondary btn--size-m" id="socialColorOther">
          <span class="btn__caption">Другой цвет</span>
        </button>
        <button type="button" class="btn btn--link btn--style-secondary btn--size-m" id="socialColorBrand" hidden><span class="btn__caption">Брендированный</span></button>
      </div>
      <input class="pe__pop-native" name="nativeColor" type="color" tabindex="-1" aria-hidden="true">
    </div>
  </form>
</section>`;
  document.querySelector("[data-color-eyedropper]").src = asset.href;
})();
