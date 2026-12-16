# Öğrenci Kayıt Sistemi

Bu proje, öğrencilerin temel bilgilerini ekleyip listeleyebildiği ve kayıtlı öğrencileri silebildiği basit bir web tabanlı öğrenci kayıt uygulamasıdır.

## Özellikler

- Öğrenci adı, soyadı, numarası ve sınıf bilgilerini ekleme
- Boş alanlar için uyarı gösterme
- Aynı öğrenci numarasıyla tekrar kayıt yapılmasını engelleme
- Öğrencileri tablo halinde listeleme
- Kayıt tarihini otomatik ekleme
- Kayıtlı öğrencileri silme
- Verileri tarayıcının `localStorage` alanında saklama; sayfa yenilendiğinde kayıtları koruma

## Kullanılan Teknolojiler

- HTML5
- CSS3
- JavaScript
- Bootstrap 5.3.3
- Browser Local Storage

## Projeyi Çalıştırma

1. Proje dosyalarını aynı klasöre yerleştirin.
2. HTML dosyasının adını `index.html` yapın.
3. JavaScript dosyasını `script.js` olarak adlandırın.
4. HTML dosyasında bağlı olan `style.css` dosyasını ekleyin. Projede özel bir CSS dosyası yoksa bu bağlantıyı HTML'den kaldırabilirsiniz.
5. `index.html` dosyasını tarayıcıda açın.

> Bootstrap CDN üzerinden yüklendiği için Bootstrap dosyalarının ayrıca indirilmesi gerekmez. CDN kullanımı için internet bağlantısı gerekir.

## Dosya Yapısı

```text
ogrenci-kayit-sistemi/
├── index.html
├── script.js
├── style.css
└── README.md
```

## Veri Saklama

Öğrenci kayıtları sunucuya veya veritabanına gönderilmez. Tarayıcının `localStorage` alanında, kullanılan tarayıcı ve cihaz üzerinde saklanır. Tarayıcı verileri temizlenirse kayıtlar silinebilir.

## Geliştirme

Projeyi geliştirmek veya tasarımını değiştirmek için HTML, CSS ve JavaScript dosyalarını düzenleyebilirsiniz.

---

**Not:** Bu proje eğitim ve temel JavaScript pratiği amacıyla hazırlanmıştır.
