# İnternet Programlama – Take-home Vize Ödevi (React.js)

- **Ad Soyad:** Sümeye Kaya
- **Öğrenci No:** 25580102
- **Son teslim tarihi:** 10.12.2026

Tek React projesinde iki bağımsız bölüm vardır: **Soru 1 – Öğrenci not takip paneli** ve **Soru 2 – Yapılacak işler uygulaması**. İki bölüm `App` bileşeninde alt alta gösterilir. Sunucu, API, veritabanı ve giriş sistemi yoktur; sayfa yenilenince veriler sıfırlanır.

## Kurulum ve başlatma

Gereksinim: Node.js (20.19 veya üstü) ve npm. Proje Vite ile oluşturulmuştur.

```
npm install
npm run dev
```

Terminalde yazan adresi (genellikle http://localhost:5173) tarayıcıda açın.

Üretim derlemesi için: `npm run build`, derlemeyi önizlemek için: `npm run preview`.

## Klasör yapısı

```
25580102_SumeyeKaya_InternetVize/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── ekran-goruntuleri/
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── App.css
    └── components/
        ├── not/
        │   ├── NotPaneli.jsx       (öğrenci state'i, ekleme/silme, sayı ve ortalama)
        │   ├── OgrenciFormu.jsx    (kontrollü form ve doğrulama)
        │   └── OgrenciListesi.jsx  (liste, Sil düğmesi, boş durum)
        └── gorev/
            ├── GorevPaneli.jsx     (görev state'i, filtre, sayaçlar)
            ├── GorevFormu.jsx      (görev ekleme formu)
            └── GorevListesi.jsx    (checkbox, Sil düğmesi, boş durum)
```

## Kontrol senaryoları

**Soru 1:** Ali 80 ve Ayşe 60 eklenince öğrenci sayısı 2, ortalama 70.00 olur. Ayşe silinince sayı 1, ortalama 80.00 olur. Boş not ve 101 hata mesajıyla reddedilir; 0 notlu öğrenci eklenebilir.

**Soru 2:** "Ders çalış" ve "Ödev yükle" eklenip ilki tamamlanınca toplam 2, aktif 1, tamamlanan 1 olur. Aktif filtresinde yalnızca "Ödev yükle" görünür. Bu görev silinince toplam 1, aktif 0, tamamlanan 1 olur ve ekranda "Bu filtrede görev yok" yazar. Tümü filtresine dönünce tamamlanan görev üstü çizili olarak görünür.

## Ekran görüntüleri

### Soru 1
![Soru 1 - Ali ve Ayşe eklendi](ekran-goruntuleri/soru1-1.png)
![Soru 1 - Ayşe silindi ve hata mesajı](ekran-goruntuleri/soru1-2.png)

### Soru 2
![Soru 2 - Aktif filtresi](ekran-goruntuleri/soru2-1.png)
![Soru 2 - Silme sonrası Tümü filtresi](ekran-goruntuleri/soru2-2.png)

## Kısa açıklama (useState, props, filtrelenmiş liste)

`useState` ile her bölüm kendi verisini tutar: `NotPaneli` öğrenci dizisini, `GorevPaneli` görev dizisini ve seçili filtreyi, form bileşenleri ise input değerlerini ve hata mesajını saklar. Input'ların `value` değeri state'ten gelip `onChange` ile güncellendiği için formlar kontrollüdür. Veri yukarıdan aşağıya props ile aktarılır; örneğin `GorevPaneli`, `GorevListesi` bileşenine `gorevler` dizisini ve `onSil`, `onDurumDegistir` fonksiyonlarını prop olarak verir. Alt bileşen bir düğmeye basıldığında bu fonksiyonu çağırır, state ise yalnızca panel bileşeninde değişir. State'i doğrudan değiştirmemek için ekleme yaparken `[...dizi, yeni]`, silerken `filter`, tamamlama durumunu değiştirirken `map` ve `{ ...gorev }` ile yeni dizi ve nesne üretilir. Asıl görev dizisi (`gorevler` state'i) bütün görevleri her zaman saklar ve sayaçlar bu diziden hesaplanır. Filtrelenmiş liste (`gorunenGorevler`) ise her render'da asıl diziden `filter` ile üretilen geçici bir dizidir ve state'e yazılmaz. Bu yüzden filtre değiştirmek hiçbir görevi silmez, sadece ekranda neyin görüneceğini belirler.

## Kullanılan kaynaklar

- Ders notları
- React dokümantasyonu: https://react.dev/learn (State, props, listeleri render etme, formlar)
- Vite dokümantasyonu: https://vite.dev/guide/
- MDN Web Docs (Array `map`, `filter`, `reduce`, CSS flexbox)
- **Yapay zekâ desteği:** Claude (Anthropic) kodun yazılmasında, CSS düzeninde ve bu README'nin hazırlanmasında yardımcı olarak kullanıldı. Kontrol senaryolarını tarayıcıda kendim deneyip sonuçları kontrol ettim ve kodu açıklayabilecek şekilde inceledim.
