
// baloncuk.js - Frutiger Aero cam baloncuk efekti

const MAKSIMUM_BALONCUK = 45;
const MINIMUM_ARALIK = 12;
const MAKSIMUM_ARALIK = 30;

let baloncukTuvali = null;
let baloncukCizimi = null;

const baloncuklar = [];

const fare = {
    x: 0,
    y: 0,
    oncekiX: 0,
    oncekiY: 0,
    sonHareket: 0,
    yonX: 0,
    yonY: 0
};

let animasyonCalisiyor = false;
let sonBaloncukKonumu = null;
let sonZaman = 0;

function rastgele(min, max) {
    return Math.random() * (max - min) + min;
}

function sinirla(deger, min, max) {
    return Math.max(min, Math.min(max, deger));
}

function baloncukEkle() {
    const boyut = rastgele(7, 19);

    // İmlecin hareket yönünü kullanarak baloncukları
    // hareketin biraz gerisinde oluştur.
    const dagilma = rastgele(-13, 13);

    const yanX = -fare.yonY;
    const yanY = fare.yonX;

    const x = fare.x
        - fare.yonX * rastgele(2, 12)
        + yanX * dagilma;

    const y = fare.y
        - fare.yonY * rastgele(2, 12)
        + yanY * dagilma;

    baloncuklar.push({
        x,
        y,
        yaricap: boyut,

        // İlk hareket: hafifçe geriye ve yanlara dağılım
        hizX: -fare.yonX * rastgele(0.15, 0.7) + rastgele(-0.35, 0.35),
        hizY: -fare.yonY * rastgele(0.15, 0.7) + rastgele(-0.5, 0.1),

        yukselme: rastgele(0.25, 0.65),
        salinim: rastgele(0, Math.PI * 2),
        salinimHizi: rastgele(0.015, 0.04),

        dogum: performance.now(),
        omur: rastgele(1000, 1700)
    });

    if (baloncuklar.length > MAKSIMUM_BALONCUK) {
        baloncuklar.shift();
    }
}

function tuvaliBoyutlandir() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const genislik = document.documentElement.clientWidth;
    const yukseklik = document.documentElement.clientHeight;

    baloncukTuvali.width = genislik * dpr;
    baloncukTuvali.height = yukseklik * dpr;

    baloncukCizimi.setTransform(dpr, 0, 0, dpr, 0, 0);
}

function baloncukCiz(b) {
    const r = b.yaricap;

    // Dış parlaklık
    baloncukCizimi.shadowColor = "rgba(90, 210, 255, 0.65)";
    baloncukCizimi.shadowBlur = r * 0.8;

    // Cam yüzey gradyanı
    const gradyan = baloncukCizimi.createRadialGradient(
        b.x - r * 0.38,
        b.y - r * 0.42,
        r * 0.04,
        b.x,
        b.y,
        r
    );

    gradyan.addColorStop(0, "rgba(255, 255, 255, 0.88)");
    gradyan.addColorStop(0.18, "rgba(225, 250, 255, 0.55)");
    gradyan.addColorStop(0.48, "rgba(115, 220, 255, 0.25)");
    gradyan.addColorStop(0.78, "rgba(60, 175, 245, 0.20)");
    gradyan.addColorStop(1, "rgba(190, 245, 255, 0.58)");

    baloncukCizimi.beginPath();
    baloncukCizimi.arc(b.x, b.y, r, 0, Math.PI * 2);
    baloncukCizimi.fillStyle = gradyan;
    baloncukCizimi.fill();

    // Cam kenar çizgisi
    baloncukCizimi.shadowBlur = 0;
    baloncukCizimi.lineWidth = Math.max(0.8, r * 0.09);
    baloncukCizimi.strokeStyle = "rgba(255, 255, 255, 0.85)";
    baloncukCizimi.stroke();

    // İç yansıma
    baloncukCizimi.beginPath();
    baloncukCizimi.ellipse(
        b.x - r * 0.32,
        b.y - r * 0.38,
        r * 0.34,
        r * 0.19,
        -Math.PI / 5,
        0,
        Math.PI * 2
    );

    baloncukCizimi.fillStyle = "rgba(255, 255, 255, 0.92)";
    baloncukCizimi.fill();

    // Küçük ikinci parlama
    baloncukCizimi.beginPath();
    baloncukCizimi.arc(
        b.x + r * 0.42,
        b.y + r * 0.3,
        r * 0.09,
        0,
        Math.PI * 2
    );

    baloncukCizimi.fillStyle = "rgba(255, 255, 255, 0.8)";
    baloncukCizimi.fill();
}

function animasyonDongusu(zaman) {
    const delta = sonZaman
        ? Math.min((zaman - sonZaman) / 16.67, 2)
        : 1;

    sonZaman = zaman;

    const simdi = performance.now();

    const genislik = document.documentElement.clientWidth;
    const yukseklik = document.documentElement.clientHeight;

    baloncukCizimi.clearRect(0, 0, genislik, yukseklik);

    for (let i = baloncuklar.length - 1; i >= 0; i--) {
        const b = baloncuklar[i];
        const yas = simdi - b.dogum;

        if (yas >= b.omur) {
            baloncuklar.splice(i, 1);
            continue;
        }

        // Doğal yatay salınım
        b.salinim += b.salinimHizi * delta;

        // Baloncukların yumuşak hareketi
        b.x += (b.hizX + Math.sin(b.salinim) * 0.25) * delta;
        b.y += (b.hizY - b.yukselme) * delta;

        // Hareket zamanla yavaşlar
        b.hizX *= Math.pow(0.985, delta);
        b.hizY *= Math.pow(0.985, delta);

        // Yaşlandıkça saydamlaşır
        const yasOrani = yas / b.omur;
        baloncukCizimi.globalAlpha = Math.pow(1 - yasOrani, 1.25);

        baloncukCiz(b);
    }

    baloncukCizimi.globalAlpha = 1;

    // Fare uzun süredir hareket etmiyorsa animasyonun
    // kalan baloncuklar bitince durmasını sağla.
    if (baloncuklar.length === 0) {
        animasyonCalisiyor = false;
        sonZaman = 0;
        return;
    }

    requestAnimationFrame(animasyonDongusu);
}

function fareHareketEtti(olay) {
    const simdi = performance.now();

    fare.x = olay.clientX;
    fare.y = olay.clientY;

    if (fare.sonHareket > 0) {
        const deltaZaman = Math.max(simdi - fare.sonHareket, 1);

        const farkX = fare.x - fare.oncekiX;
        const farkY = fare.y - fare.oncekiY;

        const mesafe = Math.hypot(farkX, farkY);

        if (mesafe > 0) {
            fare.yonX = farkX / mesafe;
            fare.yonY = farkY / mesafe;
        }

        // Hız arttıkça baloncuk aralığı da artsın.
        const hiz = mesafe / deltaZaman;

        const aralik = sinirla(
            MINIMUM_ARALIK + hiz * 7,
            MINIMUM_ARALIK,
            MAKSIMUM_ARALIK
        );

        if (!sonBaloncukKonumu || Math.hypot(
            fare.x - sonBaloncukKonumu.x,
            fare.y - sonBaloncukKonumu.y
        ) >= aralik) {
            baloncukEkle();

            sonBaloncukKonumu = {
                x: fare.x,
                y: fare.y
            };
        }
    } else {
        // İlk hareket
        baloncukEkle();

        sonBaloncukKonumu = {
            x: fare.x,
            y: fare.y
        };
    }

    fare.oncekiX = fare.x;
    fare.oncekiY = fare.y;
    fare.sonHareket = simdi;

    if (!animasyonCalisiyor) {
        animasyonCalisiyor = true;
        sonZaman = 0;
        requestAnimationFrame(animasyonDongusu);
    }
}

function baloncukEfektiniBaslat() {
    if (baloncukTuvali) return;

    baloncukTuvali = document.createElement("canvas");
    baloncukTuvali.className = "baloncuk-tuvali";
    baloncukTuvali.setAttribute("aria-hidden", "true");

    document.body.appendChild(baloncukTuvali);

    baloncukCizimi = baloncukTuvali.getContext("2d");

    tuvaliBoyutlandir();

    document.addEventListener("mousemove", fareHareketEtti, {
        passive: true
    });

    window.addEventListener("resize", tuvaliBoyutlandir);
}

// ---------- 9. Başlatma koşulları ----------
const hareketAzaltilsin = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

const fareKullaniliyor = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;

if (!hareketAzaltilsin && fareKullaniliyor) {
    if (document.readyState === "loading") {
        document.addEventListener(
            "DOMContentLoaded",
            baloncukEfektiniBaslat,
            { once: true }
        );
    } else {
        baloncukEfektiniBaslat();
    }
}
