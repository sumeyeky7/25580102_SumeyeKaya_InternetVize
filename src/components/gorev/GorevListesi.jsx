// Görünen görevleri listeler; durum değiştirme ve silme işlemlerini
// props ile gelen fonksiyonlara (GorevPaneli'ne) bildirir.
function GorevListesi({ gorevler, bosMesaj, onDurumDegistir, onSil }) {
  if (gorevler.length === 0) {
    return <p className="bos-mesaj">{bosMesaj}</p>;
  }

  return (
    <ul className="liste">
      {gorevler.map((gorev) => (
        <li key={gorev.id} className="satir">
          <label className={gorev.tamamlandi ? "metin tamamlandi" : "metin"}>
            <input
              type="checkbox"
              checked={gorev.tamamlandi}
              onChange={() => onDurumDegistir(gorev.id)}
            />
            <span>{gorev.baslik}</span>
          </label>
          <button type="button" className="sil" onClick={() => onSil(gorev.id)}>
            Sil
          </button>
        </li>
      ))}
    </ul>
  );
}

export default GorevListesi;
