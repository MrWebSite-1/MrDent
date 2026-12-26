// Ism va telefon raqamni yuborishdan oldin tekshirish (barcha formalar)
(() => {
  const i = { uz: 0, ru: 1, en: 2 }[typeof LANG === "string" ? LANG : "uz"] || 0;
  const MSG = {
    name: ["Ismingizni harflar bilan yozing. Masalan: Aziz", "Напишите имя буквами. Например: Азиз", "Please write your name in letters. Example: Aziz"],
    phone: [
      "Telefon raqam noto‘g‘ri. Namuna: +998 90 123 45 67",
      "Неверный номер телефона. Пример: +998 90 123 45 67",
      "Invalid phone number. Example: +998 90 123 45 67 (with country code)"]
  };
  // to‘g‘ri bo‘lsa +998901234567 ko‘rinishida qaytaradi, aks holda ""
  function phone(v) {
    v = v.trim();
    if (!/^\+?[\d\s()-]+$/.test(v)) return "";
    const d = v.replace(/\D/g, "");
    if (/^(\d)\1+$/.test(d.slice(-7))) return "";
    if (d.startsWith("998")) return d.length === 12 ? "+" + d : "";
    if (v[0] !== "+") return d.length === 9 ? "+998" + d : ""; // kodsiz: 90 123 45 67
    return d.length >= 10 && d.length <= 15 ? "+" + d : "";    // chet el raqami
  }
  const name = v => /^\p{L}[\p{L}\s'’‘ʻ`.-]+$/u.test(v.trim());
  function warn(input, text) {
    let el = input.nextElementSibling;
    if (!el || !el.classList.contains("err")) {
      el = document.createElement("div");
      el.className = "err"; el.setAttribute("role", "alert");
      input.after(el);
    }
    el.textContent = text;
    el.hidden = !text;
    input.setAttribute("aria-invalid", text ? "true" : "false");
  }
  // capture: boshqa yuborish kodlaridan oldin ishlaydi
  document.addEventListener("submit", e => {
    const f = e.target, tel = f.querySelector("input[type=tel]");
    if (!tel) return;
    const nm = f.querySelector("input:not([type]), input[type=text]"), num = phone(tel.value);
    let bad = null;
    if (nm) { const ok = name(nm.value); warn(nm, ok ? "" : MSG.name[i]); if (!ok) bad = nm; }
    warn(tel, num ? "" : MSG.phone[i]);
    if (!num) bad = bad || tel;
    if (bad) {
      e.preventDefault(); e.stopImmediatePropagation();
      f.querySelectorAll(".ok").forEach(o => o.style.display = "none");
      bad.focus();
    } else tel.value = num;
  }, true);
  // yozishni boshlasa ogohlantirish yo‘qoladi
  document.addEventListener("input", e => {
    if (e.target.getAttribute && e.target.getAttribute("aria-invalid") === "true") warn(e.target, "");
  });
})();
