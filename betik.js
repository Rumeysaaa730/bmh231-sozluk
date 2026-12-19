let kavramlar = [];

const bilgi = document.getElementById("bilgi");
const kartlarKutusu = document.getElementById("kartlar");
const aramaKutusu = document.getElementById("arama");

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
    return terim.includes(aranan) || tanim.includes(aranan);
  });

  kartlariCiz(sonuc);
}

aramaKutusu.addEventListener("input", listeyiGuncelle);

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