import { useState } from "react";
import GorevFormu from "./GorevFormu";
import GorevListesi from "./GorevListesi";

// Görevler için ayrı id sayacı (öğrenci bölümünden bağımsız).
let sonId = 0;
function yeniId() {
  sonId = sonId + 1;
  return sonId;
}

const FILTRELER = [
  { deger: "tumu", yazi: "Tümü" },
  { deger: "aktif", yazi: "Aktif" },
  { deger: "tamamlanan", yazi: "Tamamlanan" },
];

function GorevPaneli() {
  // Asıl görev dizisi: bütün görevler her zaman burada durur.
  const [gorevler, setGorevler] = useState([]);
  // Seçili filtre sadece neyin GÖSTERİLECEĞİNİ belirler.
  const [filtre, setFiltre] = useState("tumu");

  function gorevEkle(baslik) {
    const yeniGorev = { id: yeniId(), baslik: baslik, tamamlandi: false };
    setGorevler([...gorevler, yeniGorev]);
  }

  function gorevDurumDegistir(id) {
    // map yeni dizi üretir; değişen görev için de yeni nesne oluşturulur.
    setGorevler(
      gorevler.map((gorev) =>
        gorev.id === id ? { ...gorev, tamamlandi: !gorev.tamamlandi } : gorev
      )
    );
  }

  function gorevSil(id) {
    setGorevler(gorevler.filter((gorev) => gorev.id !== id));
  }

  // Sayaçlar her zaman asıl diziden hesaplanır, filtreden etkilenmez.
  const toplamSayi = gorevler.length;
  const tamamlananSayi = gorevler.filter((gorev) => gorev.tamamlandi).length;
  const aktifSayi = toplamSayi - tamamlananSayi;

  // Filtrelenmiş liste: state'i değiştirmez, sadece gösterim için yeni dizi.
  let gorunenGorevler = gorevler;
  if (filtre === "aktif") {
    gorunenGorevler = gorevler.filter((gorev) => !gorev.tamamlandi);
  } else if (filtre === "tamamlanan") {
    gorunenGorevler = gorevler.filter((gorev) => gorev.tamamlandi);
  }

  // Liste boşsa hangi mesajın gösterileceği
  let bosMesaj = "";
  if (toplamSayi === 0) {
    bosMesaj = "Henüz görev yok";
  } else if (gorunenGorevler.length === 0) {
    bosMesaj = "Bu filtrede görev yok";
  }

  return (
    <section className="panel">
      <h2>Soru 2 – Yapılacak İşler</h2>

      <GorevFormu onEkle={gorevEkle} />

      <div className="ozet">
        <p>
          Toplam: <strong>{toplamSayi}</strong>
        </p>
        <p>
          Aktif: <strong>{aktifSayi}</strong>
        </p>
        <p>
          Tamamlanan: <strong>{tamamlananSayi}</strong>
        </p>
      </div>

      <div className="filtreler" role="group" aria-label="Görev filtresi">
        {FILTRELER.map((f) => (
          <button
            key={f.deger}
            type="button"
            className={filtre === f.deger ? "filtre secili" : "filtre"}
            aria-pressed={filtre === f.deger}
            onClick={() => setFiltre(f.deger)}
          >
            {f.yazi}
          </button>
        ))}
      </div>

      <GorevListesi
        gorevler={gorunenGorevler}
        bosMesaj={bosMesaj}
        onDurumDegistir={gorevDurumDegistir}
        onSil={gorevSil}
      />
    </section>
  );
}

export default GorevPaneli;
