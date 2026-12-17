import { useState } from "react";

function GorevFormu({ onEkle }) {
  const [baslik, setBaslik] = useState("");
  const [hata, setHata] = useState("");

  function gonder(event) {
    event.preventDefault();

    // trim() baştaki/sondaki boşlukları siler; "   " gibi bir başlık "" olur.
    if (baslik.trim() === "") {
      setHata("Görev başlığı boş olamaz.");
      return;
    }

    onEkle(baslik.trim());
    setBaslik("");
    setHata("");
  }

  return (
    <form className="form" onSubmit={gonder}>
      <div className="alan">
        <label htmlFor="gorev-baslik">Yeni görev</label>
        <input
          id="gorev-baslik"
          type="text"
          value={baslik}
          onChange={(e) => setBaslik(e.target.value)}
          placeholder="Örn. Ders çalış"
        />
      </div>

      <button type="submit">Ekle</button>

      {hata !== "" && (
        <p className="hata" role="alert">
          {hata}
        </p>
      )}
    </form>
  );
}

export default GorevFormu;
