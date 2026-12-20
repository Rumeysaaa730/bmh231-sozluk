let kavramlar = [];
let seciliHafta = "tumu";

const bilgi = document.getElementById("bilgi");
const kartlarKutusu = document.getElementById("kartlar");
const aramaKutusu = document.getElementById("arama");
const haftaDugmeleri = document.querySelectorAll(".haftalar button");
const temaDugmesi = document.getElementById("temaDugmesi");

function kartlariCiz(liste) {
  kartlarKutusu.textContent = "";

  for (const kavram of liste) {
    const kart = document.createElement("article");
    kart.className = "kart";

    const baslik = document.createElement("h2");
    baslik.textContent = kavram.terim + " ";
    const ingilizce = document.createElement("span");
    ingilizce.className = "ingilizce";
    ingilizce.textContent = kavram.ingilizce;
    baslik.appendChild(ingilizce);

    const etiket = document.createElement("p");
    etiket.className = "etiket";
    etiket.textContent = "Hafta " + kavram.hafta;

    const tanim = document.createElement("p");
    tanim.textContent = kavram.tanim;

    const ornek = document.createElement("p");
    ornek.className = "ornek";
    const kalin = document.createElement("strong");
    kalin.textContent = "Örnek:";
    ornek.append(kalin, " " + kavram.ornek);

    kart.append(baslik, etiket, tanim, ornek);
    kartlarKutusu.appendChild(kart);
  }

  if (liste.length === 0) {
    bilgi.textContent = "Aramanıza uygun kavram yok.";
  } else {
    bilgi.textContent = liste.length + " kavram gösteriliyor";
  }
}

function listeyiGuncelle() {
  const aranan = aramaKutusu.value.toLocaleLowerCase("tr");

  const sonuc = kavramlar.filter(function (kavram) {
    const terim = kavram.terim.toLocaleLowerCase("tr");
    const tanim = kavram.tanim.toLocaleLowerCase("tr");
    const aramaUyuyor = terim.includes(aranan) || tanim.includes(aranan);
    const haftaUyuyor = seciliHafta === "tumu" || kavram.hafta === Number(seciliHafta);
    return aramaUyuyor && haftaUyuyor;
  });

  kartlariCiz(sonuc);
}

aramaKutusu.addEventListener("input", listeyiGuncelle);

for (const dugme of haftaDugmeleri) {
  dugme.addEventListener("click", function () {
    for (const digerDugme of haftaDugmeleri) {
      digerDugme.classList.remove("secili");
    }
    dugme.classList.add("secili");
    seciliHafta = dugme.dataset.hafta;
    listeyiGuncelle();
  });
}

temaDugmesi.addEventListener("click", function () {
  document.body.classList.toggle("koyu");
  if (document.body.classList.contains("koyu")) {
    temaDugmesi.textContent = "Açık tema";
  } else {
    temaDugmesi.textContent = "Koyu tema";
  }
});

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    console.log(kavramlar);
    kartlariCiz(kavramlar);
  } catch (hata) {
    bilgi.textContent = "Kavramlar yüklenemedi, lütfen sayfayı yenileyin. (" + hata.message + ")";
  }
}

kavramlariYukle();