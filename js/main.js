// main.js - Ana sayfa (index.html) için JavaScript
// Bu dosya: oyun kartlarını oluşturur, arama / tür filtresi / sıralama yapar
// ve favorileri localStorage'da saklar.
// "oyunlar" dizisi data.js dosyasından gelir (index.html'de data.js önce yüklenir).


const oyunListesi = document.getElementById("oyun-listesi");
const aramaKutusu = document.getElementById("arama-kutusu");
const turSecimi = document.getElementById("tur-secimi");
const siralamaSecimi = document.getElementById("siralama-secimi");
const sonucBilgisi = document.getElementById("sonuc-bilgisi");
const favoriSayisiYazisi = document.getElementById("favori-sayisi");

// Favorileri localStorage'da bu isimle saklıyoruz.
// Saklanan değer: favori oyunların id numaralarından oluşan bir dizi, örn. [1, 7]
const FAVORI_ANAHTARI = "pixellog_favoriler";


// Eleman oluşturmayı kısaltır: etiket, css sınıfı ve metin verilir.
// Metni textContent ile yazıyoruz; böylece içine HTML kodu gelse bile çalışmaz (güvenli).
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

// localStorage sadece yazı (string) saklar; bu yüzden diziyi JSON'a çevirip okurken geri çeviriyoruz.
function favorileriOku() {
  const kayit = localStorage.getItem(FAVORI_ANAHTARI);
  if (kayit === null) {
    return []; // daha hiç favori eklenmemiş
  }
  try {
    const dizi = JSON.parse(kayit);
    if (Array.isArray(dizi)) {
      return dizi;
    }
    return [];
  } catch (hata) {
    // Kayıt bozuksa sayfa çökmesin, boş liste ile devam edelim
    return [];
  }
}

function favorileriKaydet(favoriDizisi) {
  localStorage.setItem(FAVORI_ANAHTARI, JSON.stringify(favoriDizisi));
}

function favoriMi(oyunId) {
  return favorileriOku().indexOf(oyunId) !== -1;
}

// Oyun favorideyse çıkarır, değilse ekler
function favoriDegistir(oyunId) {
  const favoriler = favorileriOku();
  const sira = favoriler.indexOf(oyunId);
  if (sira === -1) {
    favoriler.push(oyunId);
  } else {
    favoriler.splice(sira, 1);
  }
  favorileriKaydet(favoriler);
}

// Butonun görünümünü (kalp simgesi, renk, ekran okuyucu durumu) favori durumuna göre ayarlar
function favoriButonunuGuncelle(buton, oyun) {
  const favori = favoriMi(oyun.id);
  buton.textContent = favori ? "♥" : "♡";
  buton.setAttribute("aria-pressed", favori ? "true" : "false");
  buton.classList.toggle("aktif", favori);
}

function favoriSayisiniYaz() {
  favoriSayisiYazisi.textContent = "Favorilerin: " + favorileriOku().length;
}

// Bir oyun nesnesinden <article> kartı üretir.
// Favori butonu bağlantının DIŞINDA: bağlantı içinde buton olması HTML'de geçersizdir.
function kartOlustur(oyun) {
  const kart = elemanOlustur("article", "oyun-karti");

  const baglanti = elemanOlustur("a", "kart-baglanti");
  baglanti.href = "oyun.html?id=" + oyun.id; // detay sayfası id'yi URL'den okuyacak

  const gorsel = document.createElement("img");
  gorsel.src = oyun.kapak;
  gorsel.alt = oyun.ad + " kapak görseli";
  gorsel.width = 300;   // boyutları vermek, görsel yüklenirken sayfanın kaymasını önler
  gorsel.height = 420;
  gorsel.loading = "lazy";

  const bilgi = elemanOlustur("div", "kart-bilgi");
  bilgi.appendChild(elemanOlustur("h3", "kart-baslik", oyun.ad));
  bilgi.appendChild(elemanOlustur("p", "kart-alt", oyun.tur + ", " + oyun.yil));
  bilgi.appendChild(elemanOlustur("p", "kart-puan", "★ " + oyun.puan.toFixed(1)));

  baglanti.appendChild(gorsel);
  baglanti.appendChild(bilgi);

  const favoriButonu = elemanOlustur("button", "favori-butonu");
  favoriButonu.type = "button";
  favoriButonu.setAttribute("aria-label", oyun.ad + " oyununu favorilere ekle");
  favoriButonunuGuncelle(favoriButonu, oyun);

  // Tıklanınca: favori durumunu değiştir, butonu ve sayacı güncelle
  favoriButonu.addEventListener("click", function () {
    favoriDegistir(oyun.id);
    favoriButonunuGuncelle(favoriButonu, oyun);
    favoriSayisiniYaz();
  });

  kart.appendChild(baglanti);
  kart.appendChild(favoriButonu);
  return kart;
}

// Türleri HTML'e elle yazmak yerine oyunlar dizisinden topluyoruz;
// yeni bir oyun eklendiğinde filtre kendiliğinden güncellenir.
function turSecenekleriniDoldur() {
  const turler = [];
  for (let i = 0; i < oyunlar.length; i++) {
    if (turler.indexOf(oyunlar[i].tur) === -1) { // aynı tür iki kez eklenmesin
      turler.push(oyunlar[i].tur);
    }
  }
  turler.sort(function (a, b) {
    return a.localeCompare(b, "tr"); // Türkçe alfabe sırasına göre
  });

  for (let i = 0; i < turler.length; i++) {
    const secenek = document.createElement("option");
    secenek.value = turler[i];
    secenek.textContent = turler[i];
    turSecimi.appendChild(secenek);
  }
}

function listeyiGuncelle() {
  const aranan = aramaKutusu.value.trim().toLowerCase();
  const secilenTur = turSecimi.value;
  const siralama = siralamaSecimi.value;

  // Önce arama ve türe uyan oyunları yeni bir diziye topluyoruz (asıl diziyi bozmamak için)
  const sonuclar = [];
  for (let i = 0; i < oyunlar.length; i++) {
    const oyun = oyunlar[i];
    const adUyuyor = oyun.ad.toLowerCase().indexOf(aranan) !== -1; // boş arama her oyunla eşleşir
    const turUyuyor = secilenTur === "hepsi" || oyun.tur === secilenTur;
    if (adUyuyor && turUyuyor) {
      sonuclar.push(oyun);
    }
  }

  // sort() diziyi yerinde değiştirir; bu yüzden asıl dizi yerine kopya olan "sonuclar" dizisini sıralıyoruz
  if (siralama === "ad") {
    sonuclar.sort(function (a, b) {
      return a.ad.localeCompare(b.ad, "tr");
    });
  } else {
    sonuclar.sort(function (a, b) {
      if (b.puan !== a.puan) {
        return b.puan - a.puan; // yüksek puan önce
      }
      return a.ad.localeCompare(b.ad, "tr"); // puanlar eşitse ada göre
    });
  }

  // Eski kartları silip yenilerini ekliyoruz
  oyunListesi.textContent = "";
  for (let i = 0; i < sonuclar.length; i++) {
    oyunListesi.appendChild(kartOlustur(sonuclar[i]));
  }

  if (sonuclar.length === 0) {
    sonucBilgisi.textContent = "Aramana uygun oyun bulunamadı.";
  } else {
    sonucBilgisi.textContent = sonuclar.length + " oyun listeleniyor.";
  }
}

aramaKutusu.addEventListener("input", listeyiGuncelle);      // her harf yazıldığında
turSecimi.addEventListener("change", listeyiGuncelle);       // tür değişince
siralamaSecimi.addEventListener("change", listeyiGuncelle);  // sıralama değişince

turSecenekleriniDoldur();
listeyiGuncelle();
favoriSayisiniYaz();
