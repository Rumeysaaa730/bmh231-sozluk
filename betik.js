let kavramlar = [];

const bilgi = document.getElementById("bilgi");
const kartlarKutusu = document.getElementById("kartlar");

async function kavramlariYukle() {
  try {
    const yanit = await fetch("kavramlar.json");
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);
    kavramlar = await yanit.json();
    console.log(kavramlar);
    bilgi.textContent = kavramlar.length + " kavram yüklendi.";
  } catch (hata) {
    bilgi.textContent = "Kavramlar yüklenemedi, lütfen sayfayı yenileyin. (" + hata.message + ")";
  }
}

kavramlariYukle();