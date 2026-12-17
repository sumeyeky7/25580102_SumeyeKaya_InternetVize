// Sadece gösterim yapar: veriyi ve silme fonksiyonunu props ile alır.
function OgrenciListesi({ ogrenciler, onSil }) {
  if (ogrenciler.length === 0) {
    return <p className="bos-mesaj">Henüz öğrenci eklenmedi</p>;
  }

  return (
    <ul className="liste">
      {ogrenciler.map((ogrenci) => (
        // key olarak sıra numarası değil, değişmeyen id kullanılır.
        <li key={ogrenci.id} className="satir">
          <span className="metin">
            {ogrenci.ad} — <strong>{ogrenci.not}</strong>
          </span>
          <button type="button" className="sil" onClick={() => onSil(ogrenci.id)}>
            Sil
          </button>
        </li>
      ))}
    </ul>
  );
}

export default OgrenciListesi;
