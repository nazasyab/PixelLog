// iletisim.js - İletişim sayfası (iletisim.html) için form doğrulaması
// Bu dosya: form gönderilirken alanları kontrol eder, hataları sayfada gösterir,
// her şey doğruysa sayfayı yenilemeden teşekkür mesajı gösterir.
// Not: Site statik olduğu için mesaj hiçbir yere gönderilmez.

const iletisimFormu = document.getElementById("iletisim-formu");
const adAlani = document.getElementById("ad");
const epostaAlani = document.getElementById("eposta");
const mesajAlani = document.getElementById("mesaj");
const adHata = document.getElementById("ad-hata");
const epostaHata = document.getElementById("eposta-hata");
const mesajHata = document.getElementById("mesaj-hata");
const formSonucu = document.getElementById("form-sonucu");

// E-posta için basit bir kontrol: "bir şey @ bir şey . bir şey" biçiminde olmalı, boşluk içermemeli
function epostaGecerliMi(eposta) {
  const desen = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return desen.test(eposta);
}

function hataGoster(alan, hataElemani, mesaj) {
  hataElemani.textContent = mesaj;
  alan.setAttribute("aria-invalid", "true"); // alan kırmızı çerçeveli olur
}

function hatalariTemizle() {
  adHata.textContent = "";
  epostaHata.textContent = "";
  mesajHata.textContent = "";
  formSonucu.textContent = "";
  adAlani.removeAttribute("aria-invalid");
  epostaAlani.removeAttribute("aria-invalid");
  mesajAlani.removeAttribute("aria-invalid");
}

function formuKontrolEt(olay) {
  olay.preventDefault(); // sayfanın yenilenmesini engelle
  hatalariTemizle();

  // trim(): baştaki ve sondaki boşlukları siler, "   " gibi girişler boş sayılır
  const ad = adAlani.value.trim();
  const eposta = epostaAlani.value.trim();
  const mesaj = mesajAlani.value.trim();
  let ilkHataliAlan = null;

  if (ad === "") {
    hataGoster(adAlani, adHata, "Lütfen adını yaz.");
    ilkHataliAlan = adAlani;
  }

  if (eposta === "") {
    hataGoster(epostaAlani, epostaHata, "Lütfen e-posta adresini yaz.");
    if (ilkHataliAlan === null) {
      ilkHataliAlan = epostaAlani;
    }
  } else if (!epostaGecerliMi(eposta)) {
    hataGoster(epostaAlani, epostaHata, "Geçerli bir e-posta adresi yaz. Örnek: ad@ornek.com");
    if (ilkHataliAlan === null) {
      ilkHataliAlan = epostaAlani;
    }
  }

  if (mesaj === "") {
    hataGoster(mesajAlani, mesajHata, "Lütfen mesajını yaz.");
    if (ilkHataliAlan === null) {
      ilkHataliAlan = mesajAlani;
    }
  } else if (mesaj.length < 10) {
    hataGoster(mesajAlani, mesajHata, "Mesajın en az 10 karakter olmalı (şu an " + mesaj.length + ").");
    if (ilkHataliAlan === null) {
      ilkHataliAlan = mesajAlani;
    }
  }

  // Hata varsa dur ve ilk hatalı alana odaklan (klavye kullanıcıları için)
  if (ilkHataliAlan !== null) {
    ilkHataliAlan.focus();
    return;
  }

  // Her şey doğru: teşekkür mesajını göster ve formu temizle
  formSonucu.textContent = "Teşekkürler " + ad + "! Mesajın alındı.";
  iletisimFormu.reset();
}

iletisimFormu.addEventListener("submit", formuKontrolEt);
