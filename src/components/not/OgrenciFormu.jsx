import { useState } from "react";

// Kontrollü form: input değerleri state'te tutulur, input'lar bu state'i gösterir.
function OgrenciFormu({ onEkle }) {
  const [ad, setAd] = useState("");
  const [not, setNot] = useState("");
  const [hata, setHata] = useState("");

  function gonder(event) {
    event.preventDefault(); // sayfanın yenilenmesini engeller

    if (ad.trim() === "") {
      setHata("Öğrenci adı boş olamaz.");
      return;
    }
    if (not.trim() === "") {
      setHata("Not boş olamaz.");
      return;
    }

    const sayisalNot = Number(not);
    if (Number.isNaN(sayisalNot) || sayisalNot < 0 || sayisalNot > 100) {
      setHata("Not 0 ile 100 arasında bir sayı olmalıdır.");
      return;
    }

    // Geçerli kayıt: üst bileşene gönder (not sayı olarak gider), formu temizle.
    onEkle(ad.trim(), sayisalNot);
    setAd("");
    setNot("");
    setHata("");
  }

  return (
    // noValidate: tarayıcının kendi uyarısı yerine bizim hata mesajımız görünsün.
    <form className="form" onSubmit={gonder} noValidate>
      <div className="alan">
        <label htmlFor="ogrenci-ad">Öğrenci adı</label>
        <input
          id="ogrenci-ad"
          type="text"
          value={ad}
          onChange={(e) => setAd(e.target.value)}
          placeholder="Örn. Ali"
        />
      </div>

      <div className="alan">
        <label htmlFor="ogrenci-not">Not (0–100)</label>
        <input
          id="ogrenci-not"
          type="number"
          min="0"
          max="100"
          step="any"
          value={not}
          onChange={(e) => setNot(e.target.value)}
          placeholder="Örn. 80"
        />
      </div>

      <button type="submit">Öğrenci Ekle</button>

      {hata !== "" && (
        <p className="hata" role="alert">
          {hata}
        </p>
      )}
    </form>
  );
}

export default OgrenciFormu;
