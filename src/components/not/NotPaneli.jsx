import { useState } from "react";
import OgrenciFormu from "./OgrenciFormu";
import OgrenciListesi from "./OgrenciListesi";

// Benzersiz id üretmek için sayaç. Her yeni öğrencide 1 artar,
// bu yüzden aynı ada sahip iki öğrencinin id'si yine farklı olur.
let sonId = 0;
function yeniId() {
  sonId = sonId + 1;
  return sonId;
}

function NotPaneli() {
  // Öğrenci listesinin tek kaynağı bu state'tir.
  const [ogrenciler, setOgrenciler] = useState([]);

  function ogrenciEkle(ad, not) {
    const yeniOgrenci = { id: yeniId(), ad: ad, not: not };
    // Diziyi değiştirmek (push) yerine yeni bir dizi oluşturuyoruz.
    setOgrenciler([...ogrenciler, yeniOgrenci]);
  }

  function ogrenciSil(id) {
    // filter yeni bir dizi döndürür; sadece id'si eşleşen kayıt çıkarılır.
    setOgrenciler(ogrenciler.filter((ogrenci) => ogrenci.id !== id));
  }

  // Sayı ve ortalama her render'da güncel listeden hesaplanır.
  const ogrenciSayisi = ogrenciler.length;
  const notToplami = ogrenciler.reduce((toplam, ogrenci) => toplam + ogrenci.not, 0);
  const ortalama = ogrenciSayisi === 0 ? "—" : (notToplami / ogrenciSayisi).toFixed(2);

  return (
    <section className="panel">
      <h2>Soru 1 – Öğrenci Not Takip Paneli</h2>

      <OgrenciFormu onEkle={ogrenciEkle} />

      <div className="ozet">
        <p>
          Öğrenci sayısı: <strong>{ogrenciSayisi}</strong>
        </p>
        <p>
          Ortalama not: <strong>{ortalama}</strong>
        </p>
      </div>

      <OgrenciListesi ogrenciler={ogrenciler} onSil={ogrenciSil} />
    </section>
  );
}

export default NotPaneli;
