/* Banner slider: changes image every 2 seconds. Banners come from config.js */
(function () {
  const box = document.getElementById("sl");
  if (!box) return;
  if (!BANNERS.length) {
    box.innerHTML = '<div class="fall">FaiZab<small>Clothing, streetwear, essentials</small></div>';
    return;
  }
  box.innerHTML = BANNERS.map((b, i) => `<img src="${b}" class="${i ? "" : "on"}" alt="FaiZab banner ${i + 1}">`).join("") +
    (BANNERS.length > 1 ? `<div class="dots">${BANNERS.map((_, i) => `<button class="${i ? "" : "on"}" aria-label="Banner ${i + 1}"></button>`).join("")}</div>` : "");
  if (BANNERS.length < 2) return;
  const imgs = box.querySelectorAll("img"), dots = box.querySelectorAll(".dots button");
  let cur = 0, timer;
  const show = n => {
    imgs[cur].classList.remove("on"); dots[cur].classList.remove("on");
    cur = (n + imgs.length) % imgs.length;
    imgs[cur].classList.add("on"); dots[cur].classList.add("on");
  };
  const start = () => { clearInterval(timer); timer = setInterval(() => show(cur + 1), 2000); };
  dots.forEach((d, i) => d.onclick = () => { show(i); start(); });
  start();
})();
