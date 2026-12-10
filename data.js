// data.js - PixelLog oyun verisi
// Bu dosyada sadece veri var: "oyunlar" adlı bir dizi ve içinde her oyun için bir nesne.
// main.js (liste sayfası) ve oyun.js (detay sayfası) bu diziyi kullanır.
// Bu yüzden HTML dosyalarında data.js, diğer JS dosyalarından ÖNCE yüklenir.
// Not: "puan" değerleri örnek amaçlıdır (5 üzerinden).

const oyunlar = [
  {
    id: 1,
    ad: "The Witcher 3: Wild Hunt",
    tur: "Rol Yapma",
    yil: 2015,
    platform: "PC, PlayStation, Xbox, Nintendo Switch",
    puan: 4.8,
    aciklama: "Canavar avcısı Geralt'ın kaybolan evladını aradığı geniş bir açık dünya macerası. Verdiğiniz kararlar hikâyenin gidişatını değiştirir.",
    kapak: "images/witcher-3.svg"
  },
  {
    id: 2,
    ad: "Hollow Knight",
    tur: "Platform",
    yil: 2017,
    platform: "PC, Nintendo Switch, PlayStation, Xbox",
    puan: 4.6,
    aciklama: "Böceklerin yaşadığı karanlık bir yeraltı krallığını keşfettiğiniz, zorlu boss savaşlarıyla dolu 2D bir aksiyon-platform oyunu.",
    kapak: "images/hollow-knight.svg"
  },
  {
    id: 3,
    ad: "Celeste",
    tur: "Platform",
    yil: 2018,
    platform: "PC, Nintendo Switch, PlayStation, Xbox",
    puan: 4.5,
    aciklama: "Genç bir dağcının zorlu bir dağın zirvesine tırmandığı, hassas zıplama ve dash hareketlerine dayanan duygusal bir platform oyunu.",
    kapak: "images/celeste.svg"
  },
  {
    id: 4,
    ad: "Portal 2",
    tur: "Bulmaca",
    yil: 2011,
    platform: "PC, PlayStation 3, Xbox 360, Nintendo Switch",
    puan: 4.7,
    aciklama: "Portal tabancasıyla test odalarındaki bulmacaları çözdüğünüz, esprili diyaloglarıyla ünlü birinci şahıs bulmaca oyunu.",
    kapak: "images/portal-2.svg"
  },
  {
    id: 5,
    ad: "Stardew Valley",
    tur: "Simülasyon",
    yil: 2016,
    platform: "PC, Nintendo Switch, PlayStation, Xbox, Mobil",
    puan: 4.6,
    aciklama: "Eski bir çiftliği devralıp ekin diktiğiniz, hayvan baktığınız ve kasaba halkıyla arkadaş olduğunuz sakin bir çiftlik simülasyonu.",
    kapak: "images/stardew-valley.svg"
  },
  {
    id: 6,
    ad: "Minecraft",
    tur: "Macera",
    yil: 2011,
    platform: "PC, Konsollar, Mobil",
    puan: 4.4,
    aciklama: "Küplerden oluşan sonsuz bir dünyada kaynak toplayıp yapılar kurduğunuz, isterseniz hayatta kalma mücadelesi verdiğiniz yaratıcı bir oyun.",
    kapak: "images/minecraft.svg"
  },
  {
    id: 7,
    ad: "The Legend of Zelda: Breath of the Wild",
    tur: "Macera",
    yil: 2017,
    platform: "Nintendo Switch, Wii U",
    puan: 4.8,
    aciklama: "Link'in yıkılmış Hyrule krallığını özgürce gezdiği, fizik kurallarıyla oynayarak çözümler bulabildiğiniz bir açık dünya macerası.",
    kapak: "images/zelda-botw.svg"
  },
  {
    id: 8,
    ad: "Red Dead Redemption 2",
    tur: "Aksiyon",
    yil: 2018,
    platform: "PlayStation, Xbox, PC",
    puan: 4.7,
    aciklama: "1899'da Amerika'nın Vahşi Batı'sında bir haydut çetesinin dağılışını anlatan; hikâyesi ve atmosferiyle öne çıkan bir aksiyon oyunu.",
    kapak: "images/red-dead-2.svg"
  },
  {
    id: 9,
    ad: "Civilization VI",
    tur: "Strateji",
    yil: 2016,
    platform: "PC, Nintendo Switch, PlayStation, Xbox, Mobil",
    puan: 4.3,
    aciklama: "Küçük bir yerleşimle başlayıp bir medeniyeti çağlar boyunca büyüttüğünüz, sıra tabanlı bir strateji oyunu.",
    kapak: "images/civilization-6.svg"
  },
  {
    id: 10,
    ad: "Resident Evil 4 Remake",
    tur: "Korku",
    yil: 2023,
    platform: "PC, PlayStation, Xbox",
    puan: 4.5,
    aciklama: "Ajan Leon'un kaçırılan başkan kızını kırsal bir köyde aradığı, klasik oyunun gerilimi artırılmış yeniden yapımı.",
    kapak: "images/resident-evil-4.svg"
  },
  {
    id: 11,
    ad: "Forza Horizon 5",
    tur: "Yarış",
    yil: 2021,
    platform: "PC, Xbox, PlayStation 5",
    puan: 4.4,
    aciklama: "Meksika'nın çöllerinde, ormanlarında ve şehirlerinde özgürce yarıştığınız, çok geniş araç koleksiyonuna sahip bir yarış oyunu.",
    kapak: "images/forza-horizon-5.svg"
  },
  {
    id: 12,
    ad: "Rocket League",
    tur: "Spor",
    yil: 2015,
    platform: "PC, PlayStation, Xbox, Nintendo Switch",
    puan: 4.2,
    aciklama: "Roketli arabalarla futbol oynadığınız, hızlı tempolu ve rekabetçi bir takım oyunu.",
    kapak: "images/rocket-league.svg"
  }
];
