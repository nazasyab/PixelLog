// oyun.js - Oyun detay sayfası (oyun.html) için JavaScript
// Bu dosya: URL'deki id'ye göre oyunu bulur, detayını gösterir,
// puan + yorum formunu doğrular ve yorumları localStorage'da saklar.
// "oyunlar" dizisi data.js dosyasından gelir.

const detayAlani = document.getElementById("oyun-detay");
const formBolumu = document.getElementById("yorum-formu-bolumu");
const yorumlarBolumu = document.getElementById("yorumlar-bolumu");
const yorumFormu = document.getElementById("yorum-formu");
const puanSecimi = document.getElementById("puan-secimi");
const yorumAlani = document.getElementById("yorum-alani");
const puanHata = document.getElementById("puan-hata");
const yorumHata = document.getElementById("yorum-hata");
const formDurumu = document.getElementById("form-durumu");
const yorumListesi = document.getElementById("yorum-listesi");
const yorumYok = document.getElementById("yorum-yok");

// Adres örneği: oyun.html?id=3  ->  "id" parametresinin değeri "3" (yazı olarak gelir)
const adresParametreleri = new URLSearchParams(window.location.search);
const oyunId = Number(adresParametreleri.get("id")); // yazıyı sayıya çeviriyoruz; id yoksa 0 olur
const secilenOyun = oyunuBul(oyunId);

// Her oyunun yorumları ayrı bir anahtarla saklanır: pixellog_yorumlar_3 gibi
const YORUM_ANAHTARI = "pixellog_yorumlar_" + oyunId;

// (main.js ile aynı; bu sayfada main.js yüklenmediği için burada da tanımlıyoruz)
function elemanOlustur(etiket, sinifAdi, metin) {
  const eleman = document.createElement(etiket);
  if (sinifAdi) {
    eleman.className = sinifAdi;
  }
  if (metin) {
    eleman.textContent = metin;
  }
  return eleman;
}

// id'si verilen oyunu dizide arar; bulamazsa null döndürür
function oyunuBul(id) {
  for (let i = 0; i < oyunlar.length; i++) {
    if (oyunlar[i].id === id) {
      return oyunlar[i];
    }
  }
  return null;
}

function yorumlariOku() {
  const kayit = localStorage.getItem(YORUM_ANAHTARI);
  if (kayit === null) {
    return [];
  }
  try {
    const dizi = JSON.parse(kayit);
    if (Array.isArray(dizi)) {
      return dizi;
    }
    return [];
  } catch (hata) {
    return []; // kayıt bozuksa boş liste ile devam et
  }
}

function yorumlariKaydet(yorumDizisi) {
  localStorage.setItem(YORUM_ANAHTARI, JSON.stringify(yorumDizisi));
}

// Yorumlardaki puanların ortalamasını hesaplar
function ortalamaHesapla(yorumlar) {
  let toplam = 0;
  for (let i = 0; i < yorumlar.length; i++) {
    toplam += yorumlar[i].puan;
  }
  return toplam / yorumlar.length;
}

function metaMaddesiEkle(liste, etiket, deger) {
  const madde = document.createElement("li");
  const kalin = document.createElement("strong");
  kalin.textContent = etiket + ": ";
  madde.appendChild(kalin);
  madde.appendChild(document.createTextNode(deger));
  liste.appendChild(madde);
}

function detayiGoster() {
  document.title = secilenOyun.ad + " | PixelLog"; // sekme başlığını oyunun adı yap

  const kapak = document.createElement("img");
  kapak.className = "detay-kapak";
  kapak.src = secilenOyun.kapak;
  kapak.alt = secilenOyun.ad + " kapak görseli";
  kapak.width = 300;
  kapak.height = 420;

  const bilgi = elemanOlustur("div", "detay-bilgi");
  bilgi.appendChild(elemanOlustur("h1", "", secilenOyun.ad));

  const metaListesi = elemanOlustur("ul", "meta-listesi");
  metaMaddesiEkle(metaListesi, "Tür", secilenOyun.tur);
  metaMaddesiEkle(metaListesi, "Yıl", String(secilenOyun.yil));
  metaMaddesiEkle(metaListesi, "Platform", secilenOyun.platform);
  bilgi.appendChild(metaListesi);

  const puanSatiri = elemanOlustur("p", "puan-satiri");
  puanSatiri.appendChild(elemanOlustur("span", "puan-rozeti", "★ " + secilenOyun.puan.toFixed(1)));
  puanSatiri.appendChild(elemanOlustur("span", "", "PixelLog puanı (5 üzerinden)"));
  bilgi.appendChild(puanSatiri);

  // Kullanıcıların verdiği puanların ortalaması; yorum eklendikçe güncellenir
  const ortalamaYazisi = elemanOlustur("p", "kullanici-ortalama");
  ortalamaYazisi.id = "kullanici-ortalama";
  bilgi.appendChild(ortalamaYazisi);

  bilgi.appendChild(elemanOlustur("p", "aciklama", secilenOyun.aciklama));

  detayAlani.appendChild(kapak);
  detayAlani.appendChild(bilgi);
}

function oyunBulunamadiGoster() {
  document.title = "Oyun bulunamadı | PixelLog";
  const bilgi = elemanOlustur("div", "detay-bilgi");
  bilgi.appendChild(elemanOlustur("h1", "", "Oyun bulunamadı"));
  bilgi.appendChild(elemanOlustur("p", "aciklama", "Aradığın oyun listede yok. Ana sayfadan bir oyun seçerek tekrar deneyebilirsin."));
  detayAlani.appendChild(bilgi);
  detayAlani.classList.add("detay-tek-sutun"); // kapak olmadığı için tek sütun (stil CSS dosyasında)

  // Oyun yoksa yorum formunu ve yorum listesini de gizliyoruz
  formBolumu.hidden = true;
  yorumlarBolumu.hidden = true;
}

function ortalamaYazisiniGuncelle() {
  const yorumlar = yorumlariOku();
  const yazi = document.getElementById("kullanici-ortalama");
  if (yorumlar.length === 0) {
    yazi.textContent = "Kullanıcı ortalaması: henüz yorum yok";
  } else {
    yazi.textContent = "Kullanıcı ortalaması: " + ortalamaHesapla(yorumlar).toFixed(1) +
      " / 5 (" + yorumlar.length + " yorum)";
  }
}

function yorumOgesiOlustur(yorum) {
  const oge = elemanOlustur("li", "yorum");
  const ust = elemanOlustur("div", "yorum-ust");

  // Puanı yıldızla gösteriyoruz; ekran okuyucu için aria-label ile açıklıyoruz
  const yildizlar = elemanOlustur("span", "yorum-puan", "★".repeat(yorum.puan) + "☆".repeat(5 - yorum.puan));
  yildizlar.setAttribute("role", "img");
  yildizlar.setAttribute("aria-label", "5 üzerinden " + yorum.puan + " puan");

  ust.appendChild(yildizlar);
  ust.appendChild(elemanOlustur("span", "", yorum.tarih));
  oge.appendChild(ust);
  oge.appendChild(elemanOlustur("p", "yorum-metin", yorum.yorum));
  return oge;
}

function yorumlariListele() {
  const yorumlar = yorumlariOku();
  yorumListesi.textContent = "";
  for (let i = 0; i < yorumlar.length; i++) {
    yorumListesi.appendChild(yorumOgesiOlustur(yorumlar[i]));
  }
  yorumYok.hidden = yorumlar.length > 0; // yorum varsa "henüz yorum yok" yazısı gizlenir
  ortalamaYazisiniGuncelle();
}

function hataGoster(alan, hataElemani, mesaj) {
  hataElemani.textContent = mesaj;
  alan.setAttribute("aria-invalid", "true"); // alan kırmızı çerçeveli olur, ekran okuyucu da haberdar olur
}

function hatalariTemizle() {
  puanHata.textContent = "";
  yorumHata.textContent = "";
  formDurumu.textContent = "";
  puanSecimi.removeAttribute("aria-invalid");
  yorumAlani.removeAttribute("aria-invalid");
}

function yorumGonder(olay) {
  olay.preventDefault(); // sayfanın yenilenmesini engelle
  hatalariTemizle();

  const puanDegeri = puanSecimi.value;          // seçilmediyse "" gelir
  const yorumMetni = yorumAlani.value.trim();   // baştaki/sondaki boşlukları at
  let ilkHataliAlan = null;

  if (puanDegeri === "") {
    hataGoster(puanSecimi, puanHata, "Lütfen 1 ile 5 arasında bir puan seç.");
    ilkHataliAlan = puanSecimi;
  }

  if (yorumMetni === "") {
    hataGoster(yorumAlani, yorumHata, "Yorum alanı boş bırakılamaz.");
    if (ilkHataliAlan === null) {
      ilkHataliAlan = yorumAlani;
    }
  } else if (yorumMetni.length < 10) {
    hataGoster(yorumAlani, yorumHata, "Yorumun en az 10 karakter olmalı (şu an " + yorumMetni.length + ").");
    if (ilkHataliAlan === null) {
      ilkHataliAlan = yorumAlani;
    }
  }

  // Hata varsa kaydetmeden çık ve ilk hatalı alana odaklan (klavye kullanıcıları için)
  if (ilkHataliAlan !== null) {
    ilkHataliAlan.focus();
    return;
  }

  // Hata yoksa yeni yorumu kaydet
  const yeniYorum = {
    puan: Number(puanDegeri),
    yorum: yorumMetni,
    tarih: new Date().toLocaleDateString("tr-TR")
  };
  const yorumlar = yorumlariOku();
  yorumlar.unshift(yeniYorum); // en yeni yorum listenin başında görünsün
  yorumlariKaydet(yorumlar);

  yorumlariListele();
  yorumFormu.reset();
  formDurumu.textContent = "Teşekkürler! Yorumun kaydedildi.";
}

if (secilenOyun === null) {
  oyunBulunamadiGoster();
} else {
  detayiGoster();
  yorumlariListele();
  yorumFormu.addEventListener("submit", yorumGonder);
}
